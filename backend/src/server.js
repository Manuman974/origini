import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import instagram from './routes/instagram.js';
import reviews from './routes/reviews.js';
import contact from './routes/contact.js';

const app = express();
app.use(express.json());

const allowed = (process.env.FRONTEND_URL || '').split(',').map(s => s.trim()).filter(Boolean);
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowed.length === 0 || allowed.includes(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  }
}));

app.use('/api', rateLimit({ windowMs: 60_000, max: 60 }));

app.get('/api/ping', (_req, res) => res.json({ pong: true }));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`[API] http://localhost:${port}`));

app.use('/api/instagram', instagram);
app.use('/api/reviews', reviews);
app.use('/api/contact', contact);
