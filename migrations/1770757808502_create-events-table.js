/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
exports.shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
exports.up = (pgm) => {
    
  pgm.createExtension("pgcrypto", { ifNotExists: true });
  pgm.createTable("events", {
    id:{
        type: "uuid",
        primaryKey: true,
        default: pgm.func("gen_random_uuid()")
    },
    tx_hash: { type: "text", notNull: true},
    log_index: {type: "integer", notNull: true},
    block_number: { type: "bigint", notNull: true},
    chain_id: {type: "integer", notNull: true},
    event_type: { type: "text", notNull: true},
    payload: { type: "jsonb", notNull: true},
    created_at : {
        type: "timestamp",
        default: pgm.func("now()")
    }
  })

  pgm.addConstraint(
    "events",
    "events_tx_hash_log_index_unique",
    "UNIQUE(tx_hash, log_index)"
  )
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
exports.down = (pgm) => {
    pgm.dropTable("events")
};
