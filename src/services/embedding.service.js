import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const ollamaUrl = process.env.OLLAMA_URL;

export async function embedText(text) {
  try {
    const res = await axios.post(
      `${ollamaUrl}/api/embed`,
      {
        model: 'nomic-embed-text',
        input: [text],
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 30000,
      }
    );

    return res.data.embeddings[0];
  } catch (err) {
    console.log('❌ Ollama embedding failed:', err.response?.data || err.message);
    return null;
  }
}

export async function embedChunksInBatches(chunks) {
  const uniqueChunks = [...new Map(chunks.map(c => [c.content, c])).values()];

  console.log(`🚀 Starting FREE embedding: ${uniqueChunks.length} unique chunks`);

  const batchSize = uniqueChunks.length > 500 ? 5 : 10;

  const embedded = [];

  for (let i = 0; i < uniqueChunks.length; i += batchSize) {
    const batch = uniqueChunks.slice(i, i + batchSize);
    console.log(`📦 Embedding batch ${i} - ${i + batch.length}`);

    const vectors = await Promise.all(batch.map(item => embedText(item.content)));

    for (let j = 0; j < batch.length; j++) {
      if (vectors[j]) {
        embedded.push({
          filePath: batch[j].filePath,
          content: batch[j].content,
          vector: vectors[j],
        });
      }
    }
  }

  console.log('✅ FREE embedding complete:', embedded.length);
  return embedded;
}
