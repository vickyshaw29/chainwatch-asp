import express from "express";
import eventRoutes from "./modules/events/event.routes"
import adminRoutes from "./modules/admin/routes/admin.routes"
import eligibilityRoutes from "./modules/decisions/routes/decision.guard.routes"

const app = express();
app.use(express.json());

app.get("/status", (_, res) => {
  res.json({ status: "ok" });
});

app.use("/events", eventRoutes)
app.use("/eligibility", eligibilityRoutes)
app.use("/admin", adminRoutes)

export default app;
