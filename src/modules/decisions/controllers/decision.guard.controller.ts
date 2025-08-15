import { Request, Response } from "express";
import { checkEligibility } from "../services/decision.guards.service";

export async function eligibilityConroller(
  req: Request<{ eventId: string }>,
  res: Response,
) {
  const { eventId } = req.params;

  const result = await checkEligibility(eventId);

  return res.json(result);
}
