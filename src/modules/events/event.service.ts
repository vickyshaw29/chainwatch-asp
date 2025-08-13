import logger from "../../common/logger";
import { insertEvent } from "./event.repository";
import { ChainEvent } from "./types";
import { dispatchEvaluation } from "../../common/evaluation.dispatcher";

export async function handleEvent(event: ChainEvent) {
  if (!event.txHash || event.logIndex === undefined) {
    logger.warn({ event }, "invalid event received");
  }

  const normalizeEvent: ChainEvent = {
    ...event,
    txHash: event.txHash.toLowerCase(),
    payload:
      typeof event.payload === "object" && event.payload !== null
        ? event.payload
        : {},
  };
  const savedEvent = await insertEvent(normalizeEvent);
  if (!savedEvent) {
    logger.info(
      {
        txHash: event.txHash,
        logIndex: event.logIndex,
      },
      "duplicate event ignored",
    );

    return;
  }

  logger.info(
    {
      txHash: event.txHash,
      blockNumber: event.blockNumber,
      eventType: event.eventType,
    },
    "event stored",
  );

  dispatchEvaluation(savedEvent.id);
}
