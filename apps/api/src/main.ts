import "reflect-metadata";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
import { AllExceptionsFilter } from "./common/filters/all-exceptions.filter.js";
import { SuccessResponseInterceptor } from "./common/interceptors/success-response.interceptor.js";
import { setupSwagger } from "./common/swagger/setup-swagger.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.enableCors({
    origin: config.getOrThrow<string>("CORS_ORIGIN").split(","),
    credentials: true,
  });
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new SuccessResponseInterceptor());
  setupSwagger(app, config);
  app.enableShutdownHooks();

  await app.listen(config.getOrThrow<number>("PORT"));
}

await bootstrap();
