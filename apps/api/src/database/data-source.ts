import "reflect-metadata";
import { resolve } from "node:path";
import { DataSource } from "typeorm";
import { envSchema } from "../config/env.validation.js";

const env = envSchema.parse(process.env);

export default new DataSource({
  type: "postgres",
  url: env.DATABASE_URL,
  entities: [resolve(import.meta.dirname, "../**/*.entity.js")],
  migrations: [resolve(import.meta.dirname, "migrations/*.js")],
  synchronize: false,
  migrationsRun: false,
});
