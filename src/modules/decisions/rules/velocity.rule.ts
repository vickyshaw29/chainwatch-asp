import { Rule } from "./rules.interface";
import { ChainEvent } from "../../events/types";
import pool from "../../../database/db";

export const velocityRule: Rule = {
  name: "velocityRule",

  async evaluate(event: ChainEvent) {
    if (!event.txHash) return { status: "allow" };
    const query = `
      SELECT COUNT(*)::int AS count
      FROM events
      WHERE tx_hash = $1
      AND created_at > NOW() - INTERVAL '60 seconds'
    `;
    const result = await pool.query(query, [event.txHash]);
    const recentCount = result.rows[0]?.count ?? 0;
    console.log("VELOCITY COUNT:", recentCount);
    if (recentCount >= 3) {
      return {
        status: "flag",
        reason: "high frequency activity detected",
      };
    }
    return { status: "allow" };
  },
};
