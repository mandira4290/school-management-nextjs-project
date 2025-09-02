// pages/api/schools/add-school.js

import multer from 'multer';
import path from 'path';
import fs from 'fs';
import pool from '../../../lib/db';

// Ensure upload directory exists
const uploadDir = path.join(process.cwd(), 'public/schoolImages');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// Configure multer storage
const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Handle file upload
  upload.single('image')(req, {}, async (err) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const { name, address, city, state, contact, email_id } = req.body;
      const fileName = req.file?.filename;

      if (!name || !address || !city || !state || !contact || !email_id || !fileName) {
        return res.status(400).json({ error: 'All fields are required!' });
      }

      // Store relative path in DB for browser access
      const imagePath = `/schoolImages/${fileName}`;

      const sql = `
        INSERT INTO school
        (name, address, city, state, contact, email_id, image)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      await pool.query(sql, [name, address, city, state, contact, email_id, imagePath]);

      res.status(200).json({ message: 'School added successfully!' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Database error!' });
    }
  });
}

