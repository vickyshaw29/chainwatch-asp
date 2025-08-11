import { Router } from "express";
import { handleEvent } from "./event.service";
import { ChainEvent } from "./types";
import { ingestEventController } from "./event.controller";

const router = Router();

router.post("/", ingestEventController);


export default router