import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 4000;
const dataPath = path.join(__dirname, 'data.json');

const defaultPayload = {
  header: {
    title: 'QTechy',
    imageUrl:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
  },
  navLinks: [
    { label: 'Link One', href: '#' },
    { label: 'Link Two', href: '#' },
    { label: 'Link Three', href: '#' },
  ],
  footer: {
    email: 'alisabrymuzakkir@gmail.com',
    phone: '+94 76 804 9250',
    address: '16, vellaimanal, chinabay, trincomalee',
  },
};

app.use(cors());
app.use(express.json());

app.get('/api/components', (_req, res) => {
  try {
    if (fs.existsSync(dataPath)) {
      const raw = fs.readFileSync(dataPath, 'utf-8');
      const parsed = JSON.parse(raw);
      return res.json({ ...defaultPayload, ...parsed });
    }
  } catch (err) {
    console.error('Read error', err);
  }
  return res.json(defaultPayload);
});

app.post('/api/components', (req, res) => {
  const payload = req.body || {};
  try {
    fs.writeFileSync(dataPath, JSON.stringify(payload, null, 2));
    return res.json({ status: 'ok' });
  } catch (err) {
    console.error('Write error', err);
    return res.status(500).json({ error: 'Failed to persist data' });
  }
});

app.listen(port, () => {
  console.log(`Dashboard API running on http://localhost:${port}`);
});
