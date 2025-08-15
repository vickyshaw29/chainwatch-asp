import logger from "../../../common/logger";
import { findEventById } from "../../events/event.read.repository";
import { insertDecision } from "../repositories/decision.repository";
import { Decision } from "../types";
import { registerEvaluationHandler } from "../../../common/evaluation.dispatcher";
import { runRules } from "../controllers/rule.engine";

export async function evaluateEvent(eventId: string) {
  if (!eventId) {
    logger.warn("evaluateEvent called without eventId");
    return;
  }

  const existingEvent = await findEventById(eventId);
  console.log(existingEvent, "existinEvent")
  if (!existingEvent) {
    logger.error({ eventId }, "event not found in DV decision aborted");
    return;
  }
  const ruleResult = await runRules(existingEvent);
  let decision: Decision;

  if (ruleResult.status == "allow") {
    decision = {
      eventId,
      status: "allow",
      reason: "alln rules passed",
    };
  } else {
    decision = {
      eventId,
      status: ruleResult.status,
      reason: ruleResult.reason,
    };
  }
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
  await evaluateEvent(eventId);
});
