import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { resolve } from "node:path";
import { DatabaseModule } from "./database/database.module.js";
import { envSchema } from "./config/env.validation.js";
import { HealthModule } from "./health/health.module.js";
import { BranchesModule } from "./branches/branches.module.js";
import { OrganizationsModule } from "./organizations/organizations.module.js";
import { PlacesModule } from "./places/places.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: resolve(import.meta.dirname, "../.env"),
      validationSchema: envSchema,
    }),
    DatabaseModule,
    HealthModule,
    OrganizationsModule,
    BranchesModule,
    PlacesModule,
  ],
})
export class AppModule {}
