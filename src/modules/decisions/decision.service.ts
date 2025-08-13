import logger from "../../common/logger";
import { findEventById } from "../events/event.read.repository";
import { insertDecision } from "./decision.repository";
import { Decision } from "./types";
import { registerEvaluationHandler } from "../../common/evaluation.dispatcher"

export async function evaluateEvent(eventId: string) {
  if (!eventId) {
    logger.warn("evaluateEvent called without eventId");
    return;
  }

  const existingEvent = await findEventById(eventId);
  if (!existingEvent) {
    logger.error({ eventId }, "event not found in DV decision aborted");
    return;
  }
  const decision: Decision = {
    eventId,
    status: "allow",
    reason: "default evaluation",
  };

  const savedDecision = await insertDecision(decision);
  if (!savedDecision) {
    logger.error({ eventId }, "decision innsert returned empty result");
    return;
  }
  logger.info(
    {
      eventId: savedDecision.event_id,
      status: savedDecision.status,
    },
    "decision stored",
  );

  return savedDecision;
}


registerEvaluationHandler(async (eventId: string) => {
  await evaluateEvent(eventId)
})