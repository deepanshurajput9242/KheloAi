import { neon } from '@neondatabase/serverless';
import 'dotenv/config';

const sql = neon(process.env.DATABASE_URL);

await sql`
  CREATE TABLE IF NOT EXISTS creations (
    id        SERIAL PRIMARY KEY,
    user_id   TEXT      NOT NULL,
    prompt    TEXT      NOT NULL,
    content   TEXT      NOT NULL,
    type      TEXT      NOT NULL,
    publish   BOOLEAN   DEFAULT false,
    likes     TEXT[]    DEFAULT '{}',
    created_at TIMESTAMP DEFAULT NOW()
  )
`;

console.log('✅ creations table created (or already exists).');
process.exit(0);
