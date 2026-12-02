import { Pool } from "pg";

// Dùng chung 1 pool giữa các lần hot-reload ở dev
const g = globalThis as unknown as { pool?: Pool };
export const pool = (g.pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 3 }));
