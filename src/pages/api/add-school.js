import multer from 'multer';
import path from 'path';
import pool from '../../lib/db';

// Configure multer storage
const upload = multer({
  storage: multer.diskStorage({
    destination: './public/schoolImages',
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
  }),
});

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

  upload.single('image')(req, {}, async (err) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const { name, address, city, state, contact, email_id } = req.body;
      const image = req.file?.filename;

      if (!name || !address || !city || !state || !contact || !email_id || !image) {
        return res.status(400).json({ error: 'All fields are required!' });
      }

      const sql = `
        INSERT INTO school
        (name, address, city, state, contact, email_id, image)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      await pool.query(sql, [name, address, city, state, contact, email_id, image]);

      res.status(200).json({ message: 'School added successfully!' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Database error!' });
    }
  });
}
