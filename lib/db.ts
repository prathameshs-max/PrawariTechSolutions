// Enquiry storage in Neon Postgres. The connection string comes only from Vercel's environment
// settings (DATABASE_URL, set automatically by the Neon integration); it never appears in the code.
import { neon } from "@neondatabase/serverless";
import type { EnquiryInput } from "./validation";

type Sql = ReturnType<typeof neon>;
let sql: Sql | null = null;
let ready: Promise<void> | null = null;

export function dbConfigured() {
  return Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL);
}

function client(): Sql {
  if (!sql) sql = neon((process.env.DATABASE_URL || process.env.POSTGRES_URL)!);
  return sql;
}

// Creates the table the first time it's needed, so there is no manual setup step.
function ensureTable() {
  if (!ready) {
    const q = client();
    ready = (async () => {
      await q`CREATE TABLE IF NOT EXISTS enquiries (
        id BIGSERIAL PRIMARY KEY,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        name TEXT NOT NULL,
        company TEXT,
        email TEXT,
        phone TEXT NOT NULL,
        industry TEXT,
        service TEXT,
        message TEXT NOT NULL,
        page TEXT,
        ip_hash TEXT,
        status TEXT NOT NULL DEFAULT 'new'
      )`;
      await q`CREATE INDEX IF NOT EXISTS enquiries_ip_time ON enquiries (ip_hash, created_at)`;
    })().catch((e) => {
      ready = null;
      throw e;
    });
  }
  return ready;
}

export async function recentCount(ipHash: string, minutes: number) {
  await ensureTable();
  const rows = (await client()`SELECT count(*)::int AS n FROM enquiries
    WHERE ip_hash = ${ipHash} AND created_at > now() - make_interval(mins => ${minutes})`) as { n: number }[];
  return rows[0]?.n ?? 0;
}

export async function saveEnquiry(e: EnquiryInput, meta: { ipHash: string; page: string }) {
  await ensureTable();
  const rows = (await client()`INSERT INTO enquiries (name, company, email, phone, industry, service, message, page, ip_hash)
    VALUES (${e.name}, ${e.company || null}, ${e.email || null}, ${e.phone}, ${e.industry || null}, ${e.service || null}, ${e.message}, ${meta.page}, ${meta.ipHash})
    RETURNING id`) as { id: number }[];
  return rows[0]?.id;
}
