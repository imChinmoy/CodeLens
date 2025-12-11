import fs from 'fs';

function cleanText(text) {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function chunkText(text, chunkSize = 800) {
  const cleaned = cleanText(text);

  const chunks = [];
  let start = 0;

  while (start < cleaned.length) {
    const chunk = cleaned.slice(start, start + chunkSize);
    chunks.push(chunk);
    start += chunkSize;
  }

  return chunks;
}

export function processFilesIntoChunks(filePaths) {
  let totalChunks = 0;
  const allChunks = [];

  console.log('⚙️ Starting chunking process...');

  for (const filePath of filePaths) {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');

      if (!content || content.trim().length < 50) {
        console.log('⏭️ Skipping tiny/empty file:', filePath);
        continue;
      }

      const chunks = chunkText(content);

      console.log(`📦 ${filePath} → ${chunks.length} chunks`);

      for (const chunk of chunks) {
        allChunks.push({
          filePath,
          content: chunk,
        });
      }

      totalChunks += chunks.length;
    } catch (err) {
      console.log('❌ Failed to read file:', filePath);
    }
  }

  console.log('✅ Total chunks created:', totalChunks);
  return allChunks;
}
