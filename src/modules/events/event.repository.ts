import pool from "../../database/db";
import { ChainEvent } from "./types";

export async function insertEvent(event: ChainEvent){
    const query = `
        INSERT INTO events(
            tx_hash,
            log_index,
            block_number,
            chain_id,
            event_type,
            payload
        )
        VALUES($1,$2,$3,$4,$5,$6)
        ON CONFLICT(tx_hash, log_index) DO NOTHING
        RETURNING *
    `

    const values = [
        event.txHash, event.logIndex, event.blockNumber, event.chainId, event.eventType, event.payload]

        const result = await pool.query(query, values)

        return result.rows[0]
}