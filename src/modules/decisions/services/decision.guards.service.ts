import { findDecisionByEventId } from "../repositories/decision.read.repository";

export async function checkEligibility(eventId: string) {
  const decision = await findDecisionByEventId(eventId);

  if (!decision) {
    return {
      eligible: false,
      status: "pending",
    };
  }

  return {
    eligible: decision.status! == "deny",
    status: decision.status,
    reason: decision.reason,
  };
}
