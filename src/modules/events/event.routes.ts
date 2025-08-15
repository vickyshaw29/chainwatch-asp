import { Router } from "express";
import { ingestEventController } from "./event.controller";

const router = Router();

router.post("/", ingestEventController);


export default router