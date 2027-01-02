import type { INestApplication } from "@nestjs/common";
import type { ConfigService } from "@nestjs/config";
import { AllExceptionsFilter } from "./common/filters/all-exceptions.filter.js";
import { SuccessResponseInterceptor } from "./common/interceptors/success-response.interceptor.js";
import { setupSwagger } from "./common/swagger/setup-swagger.js";

export function configureApp(app: INestApplication, config: ConfigService) {
  app.enableCors({
    origin: config.getOrThrow<string>("CORS_ORIGIN").split(","),
    credentials: true,
  });
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new SuccessResponseInterceptor());
  setupSwagger(app, config);
  app.enableShutdownHooks();
}
