import { Embedding } from '../models/Embedding.js';
import { cosineSimilarity } from '../../utils/similarity.js';
import { embedText } from './embedding.service.js';

export async function searchRepo(repoId, question) {
  const questionVector = await embedText(question);
  const docs = await Embedding.find({ repoId });

  const scored = docs.map(doc => ({
    ...doc._doc,
    score: cosineSimilarity(questionVector, doc.vector),
  }));

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, 5);
}
