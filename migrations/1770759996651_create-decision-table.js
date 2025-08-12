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
    pgm.createTable("decisions", {
        id: {
            type: "uuid",
            primaryKey: true,
            default: pgm.func("gen_random_uuid()")
        },
        event_id: {
            type: "uuid",
            notNull: true,
            references: "events",
            onDelete: "CASCADE" // if an event is removed during resunc, rollback or reorg handling its decisons disappear automatically
        },
        status: {
            type: "text",
            notNull: true
        },
        reason:{
            type: "text",
            notNull: true
        },
        created_at: {
            type: "timestamp",
            default: pgm.func("now()")
        }
    })
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
exports.down = (pgm) => {
    pgm.dropTable("decisions")
};
