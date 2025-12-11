import mongoose from 'mongoose';

const embeddingSchema = new mongoose.Schema({
  repoId: String,
  filePath: String,
  content: String,
  vector: {
    type: [Number],
  },
});

export const Embedding = mongoose.model('Embedding', embeddingSchema);
