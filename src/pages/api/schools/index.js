// src/pages/api/schools/index.js

import { PrismaClient } from '@prisma/client';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: false, // Required for file upload
  },
};

const prisma = new PrismaClient();

const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

export default async function handler(req, res) {
  if (req.method === 'GET') {
    // Fetch all schools
    const schools = await prisma.school.findMany();
    return res.status(200).json(schools);
  }

  if (req.method === 'POST') {
    // Handle school creation with image upload
    const form = new formidable.IncomingForm({ uploadDir, keepExtensions: true });

    form.parse(req, async (err, fields, files) => {
      if (err) return res.status(500).json({ error: 'Form parsing error' });

      const { name, address, city, state, contact, email_id } = fields;
      const image = files.image?.[0]?.newFilename;

      try {
        const newSchool = await prisma.school.create({
          data: {
            name,
            address,
            city,
            state,
            contact,
            email_id,
            image: `/schoolImages/${image}`, // store image path
          },
        });
        return res.status(201).json(newSchool);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }
    });
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
