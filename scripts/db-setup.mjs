// Runs before `next build`: applies migrations and seeds an empty database.
// Skipped when no database is configured (e.g. a local build without .env).
import { execSync } from "node:child_process";
import "dotenv/config";

if (!process.env.DATABASE_URL) {
  console.log("[db-setup] DATABASE_URL not set, skipping migrations");
  process.exit(0);
}
const run = (cmd) => execSync(cmd, { stdio: "inherit" });
run("npx prisma migrate deploy");
run("npx tsx prisma/seed.ts");
