import { ZodError } from "zod";
import config from "../../config/env.js";

export function notFound(req, res) {
  res.status(404).json({ error: "Route not found" });
}

export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: "Invalid search parameters",
      details: err.issues
    });
  }

  console.error(err);

  res.status(502).json({
    error: "An external book service is unavailable",
    ...(config.nodeEnv === "development" && { details: err.message })
  });
}