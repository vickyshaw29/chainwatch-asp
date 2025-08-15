import pool from "../../../database/db";

export async function findDecisionByEventId(eventId: string) {
  const query = `
    SELECT status, reason, created_at
    FROM decisions
    WHERE event_id = $1
    ORDER BY created_at DESC
    LIMIT 1
    `;

  const result = await pool.query(query, [eventId]);

  return result.rows[0] ?? null;
}
