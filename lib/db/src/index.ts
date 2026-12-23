import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";

const { Pool } = pg;

const connectionString = process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL;
export const hasDatabase = Boolean(connectionString);

const missingDatabaseError = () =>
  new Error("DATABASE_URL must be set. Did you forget to provision a database?");

export const pool: pg.Pool = connectionString
  ? new Pool({ connectionString })
  : ({
      connect: async () => {
        throw missingDatabaseError();
      },
      query: async () => {
        throw missingDatabaseError();
      },
      end: async () => {},
      on: () => {},
    } as unknown as pg.Pool);

export const db = drizzle(pool, { schema });

export * from "./schema";
