import { neon } from '@neondatabase/serverless';
import 'dotenv/config';

const sql = neon(process.env.DATABASE_URL);

await sql`ALTER TABLE creations ADD COLUMN IF NOT EXISTS platform TEXT DEFAULT 'general'`;

console.log('✅ platform column added (or already exists).');
process.exit(0);
