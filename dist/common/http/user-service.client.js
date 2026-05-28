"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var UserServiceClient_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserServiceClient = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const http_client_1 = require("./http-client");
let UserServiceClient = UserServiceClient_1 = class UserServiceClient {
    configService;
    httpClient;
    logger = new common_1.Logger(UserServiceClient_1.name);
    baseUrl;
    constructor(configService, httpClient) {
        this.configService = configService;
        this.httpClient = httpClient;
        this.baseUrl = this.configService.getOrThrow("app.userServiceUrl");
    }
    async verifyUserExists(userId) {
        let response;
        try {
            response = await this.httpClient.get(`${this.baseUrl}/users/${userId}/exists`, { timeoutMs: 5000 });
        }
        catch (error) {
            this.logger.error(`Error al contactar user-service [GET /users/${userId}/exists]: ` +
                `${error.message}`);
            throw new common_1.ServiceUnavailableException("El servicio de usuarios no está disponible. Intenta de nuevo.");
        }
        if (!response.ok) {
            this.logger.error(`Error al contactar user-service [GET /users/${userId}/exists]: ` +
                `HTTP ${response.status}`);
            throw new common_1.ServiceUnavailableException("El servicio de usuarios no está disponible. Intenta de nuevo.");
        }
        return response.data;
    }
};
exports.UserServiceClient = UserServiceClient;
exports.UserServiceClient = UserServiceClient = UserServiceClient_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        http_client_1.HttpClient])
], UserServiceClient);
//# sourceMappingURL=user-service.client.js.map