const { neon } = require('@neondatabase/serverless');

const sql = neon(process.env.DATABASE_URL);

async function initDB() {
  await sql`
    CREATE TABLE IF NOT EXISTS sms_data (
      id SERIAL PRIMARY KEY,
      type VARCHAR(50),
      amount VARCHAR(100),
      sender VARCHAR(100),
      date TIMESTAMP,
      original_message TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `;
}

async function insertSMS(data) {
  return await sql`
    INSERT INTO sms_data (type, amount, sender, date, original_message)
    VALUES (${data.type}, ${data.amount}, ${data.sender}, ${new Date(data.date)}, ${data.originalMessage})
    RETURNING *
  `;
}

async function getSMSData() {
  return await sql`SELECT * FROM sms_data ORDER BY created_at DESC LIMIT 100`;
}

module.exports = { initDB, insertSMS, getSMSData };