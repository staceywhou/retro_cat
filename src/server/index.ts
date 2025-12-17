import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import {
  feedCat,
  getFeedCount,
  incrementVisitorCount,
  getVisitorCount,
  getCatMood,
  addGuestbookEntry,
  getGuestbookEntries
} from './database';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.post('/api/feed', async (req: Request, res: Response) => {
  try {
    await feedCat();
    const count = await getFeedCount();
    const mood = await getCatMood();
    res.json({
      success: true,
      feedCount: count,
      mood: mood,
      message: `The cat has been fed ${count} times! 🐱`
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to feed cat' });
  }
});

app.get('/api/stats', async (req: Request, res: Response) => {
  try {
    const feedCount = await getFeedCount();
    const visitorCount = await getVisitorCount();
    const mood = await getCatMood();
    res.json({
      feedCount,
      visitorCount,
      mood
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get stats' });
  }
});

app.post('/api/visit', async (req: Request, res: Response) => {
  try {
    const count = await incrementVisitorCount();
    res.json({ visitorCount: count });
  } catch (error) {
    res.status(500).json({ error: 'Failed to increment visitor count' });
  }
});

app.post('/api/guestbook', async (req: Request, res: Response) => {
  try {
    const { name, message } = req.body;
    if (!name || !message) {
      return res.status(400).json({ error: 'Name and message are required' });
    }
    const id = await addGuestbookEntry(name, message);
    res.json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add guestbook entry' });
  }
});

app.get('/api/guestbook', async (req: Request, res: Response) => {
  try {
    const entries = await getGuestbookEntries();
    res.json(entries);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get guestbook entries' });
  }
});

// Serve index.html for root path
app.get('/', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`🐱 Retro Cat Feeder server running on http://localhost:${PORT}`);
  console.log(`Feed the cat and watch the magic happen!`);
});
