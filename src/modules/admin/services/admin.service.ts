import logger from "../../../common/logger";
import { insertBlockedAddresses } from "../repositories/admin.repository";

export async function blockAddress(address: string) {
  if (!address || typeof address !== "string") {
    throw new Error("invalid address");
  }

  const saved = await insertBlockedAddresses(address);
  if (!saved) {
    logger.info({ address }, "address already blocked");
  }

  logger.info({ address }, "address blocked");

  return {
    alreadyBlocked: false,
    address: saved.address,
  };
}
