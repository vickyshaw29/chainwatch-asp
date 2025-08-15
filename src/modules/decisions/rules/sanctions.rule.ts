import { Rule } from "./rules.interface";
import { ChainEvent } from "../../events/types";
import pool from "../../../database/db";

export const sanctionRule: Rule = {
  name: "sanctionsRule",
  async evaluate(event: ChainEvent) {
    const sender = event.payload?.sender as string | undefined;
    if (!sender) {
      return { status: "allow" };
    }

    const query = `
    SELECT 1
    FROM blocked_addresses
    WHERE address = $1
    LIMIT 1
    `;

    const result = await pool.query(query, [sender]);
    if (result.rowCount && result.rowCount > 0) {
      return {
        status: "deny",
        reason: "sender is blocked",
      };
    }
    return { status: "allow" };
  },
};
