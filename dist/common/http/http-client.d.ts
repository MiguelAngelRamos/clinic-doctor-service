export interface HttpRequestOptions {
    timeoutMs?: number;
    headers?: Record<string, string>;
}
export interface HttpResponse<T> {
    status: number;
    ok: boolean;
    data: T;
}
export declare class HttpClient {
    private readonly logger;
    get<T>(url: string, options?: HttpRequestOptions): Promise<HttpResponse<T>>;
}
