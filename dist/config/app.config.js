"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.appConfig = void 0;
const config_1 = require("@nestjs/config");
exports.appConfig = (0, config_1.registerAs)("app", () => ({
    port: parseInt(process.env.PORT ?? "3004", 10),
    nodeEnv: process.env.NODE_ENV ?? "development",
    userServiceUrl: process.env.USER_SERVICE_URL ?? "http://localhost:3002",
}));
//# sourceMappingURL=app.config.js.map