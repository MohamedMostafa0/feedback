import type { INestApplication } from "@nestjs/common";
import type { ConfigService } from "@nestjs/config";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function setupSwagger(app: INestApplication, config: ConfigService) {
  const nodeEnv = config.getOrThrow<string>("NODE_ENV");
  if (nodeEnv === "production" || nodeEnv === "test") {
    return;
  }

  const document = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle("Feedback API")
      .setDescription("Device management and customer feedback API")
      .setVersion("0.1.0")
      .build(),
  );

  SwaggerModule.setup("docs", app, document);
}
