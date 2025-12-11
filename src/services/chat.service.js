import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const OLLAMA_URL = process.env.OLLAMA_URL;

export async function generateAnswer(context, question) {
  try {
    const res = await axios.post(
      `${OLLAMA_URL}/api/chat`,
      {
        model: 'llama3.2:1b',
        keep_alive: '10m',
        stream: false,
        options: { num_ctx: 512 },
        messages: [
          { role: 'system', content: "You are a senior software engineer." },
          { role: 'user', content: `Context:\n${context}\n\nQuestion:\n${question}` }
        ],
      },
      { headers: { 'Content-Type': 'application/json' }, timeout: 60000 }
    );

    return res.data.message.content;

  } catch (err) {
    console.log('❌ Ollama chat failed:', err.response?.data || err.message);
    throw err;
  }
}
