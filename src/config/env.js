import dotenv from "dotenv";

dotenv.config();

const requiredEnv = ["RESEND_API_KEY", "CONTACT_TO_EMAIL", "RESEND_FROM_EMAIL"];

const parseInteger = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const parseOrigins = (value) => {
  const defaults =
    process.env.NODE_ENV === "production"
      ? []
      : ["http://localhost:5173", "http://127.0.0.1:5173"];

  const configured = (value || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return [...new Set([...configured, ...defaults])];
};

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: parseInteger(process.env.PORT, 5000),
  resendApiKey: process.env.RESEND_API_KEY,
  resendFromEmail: process.env.RESEND_FROM_EMAIL,
  contactToEmail: process.env.CONTACT_TO_EMAIL,
  allowedOrigins: parseOrigins(process.env.ALLOWED_ORIGINS),
  jsonBodyLimit: process.env.JSON_BODY_LIMIT || "20kb",
  contactRateLimitWindowMs: parseInteger(
    process.env.CONTACT_RATE_LIMIT_WINDOW_MS,
    15 * 60 * 1000
  ),
  contactRateLimitMax: parseInteger(process.env.CONTACT_RATE_LIMIT_MAX, 5),
};

export const validateEnv = () => {
  const missing = requiredEnv.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
};
