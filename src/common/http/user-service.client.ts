// src/common/http/user-service.client.ts
//
// Cliente HTTP REST para verificar existencia de usuario en user-service.
// Mismo patrón que patient-service — cada servicio define su propio cliente.
// No hay código compartido entre servicios.
//
import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { HttpClient, HttpResponse } from "./http-client";

export interface UserExistsResponse {
  exists: boolean;
  role: string | null;
}

@Injectable()
export class UserServiceClient {
  private readonly logger = new Logger(UserServiceClient.name);
  private readonly baseUrl: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly httpClient: HttpClient,
  ) {
    this.baseUrl = this.configService.getOrThrow<string>("app.userServiceUrl");
  }

  async verifyUserExists(userId: string): Promise<UserExistsResponse> {
    let response: HttpResponse<UserExistsResponse>;
    try {
      response = await this.httpClient.get<UserExistsResponse>(
        `${this.baseUrl}/users/${userId}/exists`,
        { timeoutMs: 5000 },
      );
    } catch (error) {
      this.logger.error(
        `Error al contactar user-service [GET /users/${userId}/exists]: ` +
          `${(error as Error).message}`,
      );
      throw new ServiceUnavailableException(
        "El servicio de usuarios no está disponible. Intenta de nuevo.",
      );
    }
    if (!response.ok) {
      this.logger.error(
        `Error al contactar user-service [GET /users/${userId}/exists]: ` +
          `HTTP ${response.status}`,
      );
      throw new ServiceUnavailableException(
        "El servicio de usuarios no está disponible. Intenta de nuevo.",
      );
    }
    return response.data;
  }
}
