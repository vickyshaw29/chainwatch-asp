import pool from "../../database/db"

export async function findEventById(id: string) {
  const result = await pool.query(
    `SELECT *
     FROM events
     WHERE id = $1`,
    [id]
  )

  return result.rows[0]
}
