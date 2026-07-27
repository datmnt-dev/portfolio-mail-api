import express from "express";
import { env, validateEnv } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import {
  corsMiddleware,
  globalRateLimiter,
  helmetMiddleware,
} from "./middleware/security.js";
import contactRoutes from "./routes/contactRoutes.js";

validateEnv();

const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(globalRateLimiter);
app.use(express.json({ limit: env.jsonBodyLimit, strict: true }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    service: "portfolio-mail-api",
    message: "Portfolio Mail API is running.",
    endpoints: {
      health: "/health",
      contact: ["/send-email", "/api/contact"],
    },
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "ok",
    service: "portfolio-mail-api",
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
  });
});

app.use(contactRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`Mail API running on port ${env.port}`);
});
