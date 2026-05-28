// src/config/app.config.ts
import { registerAs } from "@nestjs/config";

export const appConfig = registerAs("app", () => ({
  port: parseInt(process.env.PORT ?? "3004", 10),
  nodeEnv: process.env.NODE_ENV ?? "development",
  userServiceUrl: process.env.USER_SERVICE_URL ?? "http://localhost:3002",
}));
