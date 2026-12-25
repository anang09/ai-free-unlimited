import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

let db: NodePgDatabase | undefined;

// Connects on first use rather than on import, because `next build` imports
// every API route and must succeed without a database configured.
export function getDb(): NodePgDatabase {
  if (!db) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL is required");
    }
    db = drizzle(new Pool({ connectionString }));
  }
  return db;
}
