import { Request, Response } from "express";
import { handleEvent } from "./event.service";
import { ChainEvent } from "./types";
import logger from "../../common/logger";

export async function ingestEventController(req: Request, res: Response) {
  try {
    const event: ChainEvent = req.body;
    await handleEvent(event);
    res.json({ status: "ok" });
  } catch (error) {
    logger.error(
      {
        message: error instanceof Error ? error.message : error,
        stack: error instanceof Error ? error.stack : undefined,
      },
      "event ingestion failed",
    );
  }
}
