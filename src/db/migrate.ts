import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const dbPath = process.env.DATABASE_URL?.replace("file:", "") ?? "./data/groomer.db";
const absolutePath = path.isAbsolute(dbPath) ? dbPath : path.join(process.cwd(), dbPath);

const dir = path.dirname(absolutePath);
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const sqlite = new Database(absolutePath);

const tableExists = sqlite
  .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='services'")
  .get();

if (tableExists) {
  console.log("Database already migrated, skipping");
  sqlite.close();
  process.exit(0);
}
const migrationPath = path.join(process.cwd(), "drizzle", "0000_init.sql");
const sql = fs.readFileSync(migrationPath, "utf-8");

const statements = sql
  .split("--> statement-breakpoint")
  .map((s) => s.trim())
  .filter(Boolean);

for (const statement of statements) {
  sqlite.exec(statement);
}

console.log("Migration applied successfully");
sqlite.close();
