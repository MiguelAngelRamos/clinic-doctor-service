"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const helmet_1 = require("helmet");
const app_module_1 = require("./app.module");
const http_exception_filter_1 = require("./common/filters/http-exception.filter");
async function bootstrap() {
    const logger = new common_1.Logger("Bootstrap");
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use((0, helmet_1.default)());
    app.enableCors({
        origin: process.env.ALLOWED_ORIGINS?.split(",") ?? [],
        methods: ["GET", "POST", "PATCH", "DELETE"],
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
    }));
    app.useGlobalFilters(new http_exception_filter_1.HttpExceptionFilter());
    if (process.env.NODE_ENV === "development") {
        const config = new swagger_1.DocumentBuilder()
            .setTitle("clinic-doctor-service")
            .setDescription("Microservicio de médicos y especialidades.")
            .setVersion("1.0")
            .addApiKey({ type: "apiKey", in: "header", name: "x-user-id" }, "x-user-id")
            .addApiKey({ type: "apiKey", in: "header", name: "x-user-role" }, "x-user-role")
            .build();
        swagger_1.SwaggerModule.setup("docs", app, swagger_1.SwaggerModule.createDocument(app, config));
    }
    const port = process.env.PORT ?? 3004;
    await app.listen(port);
    logger.log(`clinic-doctor-service escuchando en :${port}`);
}
void bootstrap();
//# sourceMappingURL=main.js.map