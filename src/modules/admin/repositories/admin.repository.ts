import pool from "../../../database/db";

export async function insertBlockedAddresses(address: string) {
  const query = `
    INSERT INTO blocked_addresses (address)
    VALUES ($1)
    ON CONFLICT (address) DO NOTHING
    RETURNING *
    `;

  const result = await pool.query(query, [address]);

  return result.rows[0] ?? null;
}
