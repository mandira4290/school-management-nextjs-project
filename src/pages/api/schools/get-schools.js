import pool from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  try {
    const [rows] = await pool.query(
      "SELECT id, name, address, city, state, contact, email_id, image FROM school"
    );
    res.status(200).json({ schools: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch schools." });
  }
}
