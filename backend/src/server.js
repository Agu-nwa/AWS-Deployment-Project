import 'dotenv/config';
import express from 'express';
import pg from 'pg';

const app = express();
const port = Number(process.env.PORT || 3000);
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
});

app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok', database: 'reachable' });
  } catch {
    res.status(503).json({ status: 'degraded', database: 'unavailable' });
  }
});

app.get('/api/tickets', async (_req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, title, description, status, created_at
       FROM tickets ORDER BY created_at DESC`
    );
    res.json(result.rows);
  } catch {
    res.status(500).json({ error: 'Unable to retrieve tickets' });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`CloudDesk API listening on port ${port}`);
});
