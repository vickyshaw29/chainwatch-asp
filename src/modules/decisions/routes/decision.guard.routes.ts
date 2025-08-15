import { Router } from "express";
import { eligibilityConroller } from "../controllers/decision.guard.controller";


const router = Router();

router.get("/:eventId", eligibilityConroller)

export default router