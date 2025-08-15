import app from "./app";
import logger from "./common/logger";
import pool from "./database/db";
import "./modules/decisions/services/decision.service"


const PORT = 3000;

async function start() {
  try {
    await pool.query("SELECT 1");
    logger.info("pg db connected");
    app.listen(PORT, () => {
      logger.info(`chainwatch-asp running on port ${PORT}`);
    });
  } catch (err) {
    logger.error(err);
    process.exit(1);
  }
}

start();
