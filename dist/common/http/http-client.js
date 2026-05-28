"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var HttpClient_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpClient = void 0;
const common_1 = require("@nestjs/common");
let HttpClient = HttpClient_1 = class HttpClient {
    logger = new common_1.Logger(HttpClient_1.name);
    async get(url, options = {}) {
        const timeoutMs = options.timeoutMs ?? 5000;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), timeoutMs);
        try {
            const response = await fetch(url, {
                method: "GET",
                headers: { "Content-Type": "application/json", ...options.headers },
                signal: controller.signal,
            });
            const data = (await response.json().catch(() => null));
            return {
                status: response.status,
                ok: response.ok,
                data,
            };
        }
        finally {
            clearTimeout(timeout);
        }
    }
};
exports.HttpClient = HttpClient;
exports.HttpClient = HttpClient = HttpClient_1 = __decorate([
    (0, common_1.Injectable)()
], HttpClient);
//# sourceMappingURL=http-client.js.map