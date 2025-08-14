import pool from "../../database/db"
import { ChainEvent } from "./types"

export async function findEventById(id: string): Promise<ChainEvent | null> {
  const result = await pool.query(
    `SELECT *
     FROM events
     WHERE id = $1`,
    [id]
  )

  const row = result.rows[0]
  if (!row) return null

  return {
    txHash: row.tx_hash,
    logIndex: Number(row.log_index),
    blockNumber: Number(row.block_number),
    chainId: Number(row.chain_id),
    eventType: row.event_type,
    payload: row.payload
  }
}
