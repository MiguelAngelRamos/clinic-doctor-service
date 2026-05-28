import { ConfigService } from "@nestjs/config";
import { HttpClient } from "./http-client";
export interface UserExistsResponse {
    exists: boolean;
    role: string | null;
}
export declare class UserServiceClient {
    private readonly configService;
    private readonly httpClient;
    private readonly logger;
    private readonly baseUrl;
    constructor(configService: ConfigService, httpClient: HttpClient);
    verifyUserExists(userId: string): Promise<UserExistsResponse>;
}
