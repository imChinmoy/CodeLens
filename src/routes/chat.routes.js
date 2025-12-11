import express from 'express';
import { searchRepo } from '../services/search.service.js';
import { generateAnswer } from '../services/chat.service.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { repoId, question } = req.body;

  const matches = await searchRepo(repoId, question);
  const uniqueByFile = new Map();

  for (const m of matches) {
    if (!uniqueByFile.has(m.filePath)) {
      uniqueByFile.set(m.filePath, m.content);
    }
  }

  const context = Array.from(uniqueByFile.values()).join('\n');

  const answer = await generateAnswer(context, question);

  res.json({
    answer,
    sources: [...new Set(matches.map(m => m.filePath))],
  });
});

export default router;
