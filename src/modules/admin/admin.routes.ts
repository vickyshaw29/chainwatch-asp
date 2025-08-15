import { Router } from "express";
import { blockAddressController } from "./admin.controller";

const router = Router()

router.post("/blockaddress", blockAddressController)

export default router