import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const DIR = "drizzle/tenant";
const OUT = "src/db/tenant-schema-sql.ts";

const files = (await readdir(DIR)).filter((f) => f.endsWith(".sql")).sort();
if (files.length === 0) {
  console.error(`No hay archivos .sql en ${DIR}. Corre primero drizzle-kit generate.`);
  process.exit(1);
}

let sql = "";
for (const f of files) {
  sql += await readFile(join(DIR, f), "utf8") + "\n";
}

sql = sql
  .replace(/\\/g, "\\\\")
  .replace(/`/g, '"')
  .replace(/\$\{/g, "\\${")
  .replace(/-->\s*statement-breakpoint/g, "")
  .trim();

const content =
  "// AUTO-GENERADO por bundle-tenant-sql.ts - NO editar a mano.\n" +
  "// Fuente: drizzle/tenant/*.sql (generado desde el ORM).\n" +
  "export const TENANT_SCHEMA_SQL = `\n" + sql + "\n`;\n";

await writeFile(OUT, content, "utf8");
console.log(`${OUT} generado desde ${files.length} archivo(s) SQL`);
