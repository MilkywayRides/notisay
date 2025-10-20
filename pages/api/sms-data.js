const { insertSMS, initDB } = require('../../lib/db');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { apiKey, type, amount, sender, date, originalMessage } = req.body;

  if (apiKey !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Invalid API key' });
  }

  try {
    await initDB();
    const result = await insertSMS({ type, amount, sender, date, originalMessage });
    res.status(200).json(result[0]);
  } catch (error) {
    console.error('Error saving SMS:', error);
    res.status(500).json({ error: 'Failed to save SMS' });
  }
};