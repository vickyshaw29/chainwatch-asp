import pool from "../../../database/db"
import { Decision, DecisionRow } from "../types"

export async function insertDecision(
  decision: Decision
): Promise<DecisionRow | undefined> {
  const query = `
    INSERT INTO decisions (
      event_id,
      status,
      reason
    )
    VALUES ($1,$2,$3)
    RETURNING *
  `

  const values = [
    decision.eventId,
    decision.status,
    decision.reason
  ]

  try {
    const result = await pool.query(query, values)
    console.log("decision insert result:", result.rows)
    return result.rows[0]
  } catch (err) {
    console.error("POSTGRES ERROR:", err)
    throw err
  }
}
