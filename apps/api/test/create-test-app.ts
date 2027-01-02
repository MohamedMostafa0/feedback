import { ConfigService } from "@nestjs/config";
import { Test } from "@nestjs/testing";
import { AppModule } from "../src/app.module.js";
import { configureApp } from "../src/configure-app.js";
import { assertTestDatabaseUrl } from "./test-database.js";

export async function createTestApp() {
  const moduleRef = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

  const app = moduleRef.createNestApplication();
  const config = app.get(ConfigService);
  assertTestDatabaseUrl(config.getOrThrow<string>("DATABASE_URL"));
  configureApp(app, config);
  await app.init();
  return app;
}
