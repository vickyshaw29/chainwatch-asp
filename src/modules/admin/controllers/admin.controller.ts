import { Request, Response } from "express";
import { blockAddress } from "../services/admin.service";
import logger from "../../../common/logger";


export async function blockAddressController (req: Request, res:Response){
    try {
        const { address } = req.body
        const result = await blockAddress(address);

        if(result.alreadyBlocked){
            return res.json({
                message: "address already blocked"
            })
        }

        return res.json({
            status: "blocked",
            address: result.address
        })
    } catch (error) {
            logger.error({error}, "failed to block address")
            return res.status(400).json({
                error: "Invalid request"
            })
    }
}