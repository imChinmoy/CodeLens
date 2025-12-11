import fs from 'fs-extra';

import { cloneRepo } from '../services/repo.service.js';
import { scanRepoFiles } from '../../utils/fileScanner.js';
import { processFilesIntoChunks } from '../../utils/chunker.js';
import { embedChunksInBatches } from '../services/embedding.service.js';
import { Embedding } from '../models/Embedding.js';

export const analyzeRepo = async (req, res) => {
  try {
    const { repoUrl } = req.body;
    if (!repoUrl) {
      return res.status(400).json({
        error: 'repoUrl is required',
      });
    }
    console.log('📥 Incoming repo analyze request:', repoUrl);

    const repoId = Date.now().toString();
    const existing = await Embedding.find({ repoId });

    if (existing.length > 0) {
      console.log('⚡ Repo already embedded. Using cached vectors.');
      return res.json({
        success: true,
        cached: true,
        repoId,
        totalChunks: existing.length,
      });
    }

    const repoPath = await cloneRepo(repoUrl, repoId);

    const repoFiles = scanRepoFiles(repoPath);
    console.log('📄 Total useful files found:', repoFiles.length);

    const chunks = processFilesIntoChunks(repoFiles);
    console.log('🧠 Total final chunks ready for embeddings:', chunks.length);

    const chunkSample = chunks.slice(0, chunks.length - 1);

    const embeddedChunks = await embedChunksInBatches(chunkSample);

    console.log('🧠 Embedded chunks:', embeddedChunks.length);
    await Embedding.deleteMany({ repoId });

    await Embedding.insertMany(
      embeddedChunks.map(item => ({
        repoId,
        filePath: item.filePath,
        content: item.content,
        vector: item.vector,
      }))
    );

    console.log('✅ Stored embeddings in DB');
    await fs.remove(repoPath);
    console.log('Temporary storage deleted successfully.');

    res.json({
      success: true,
      repoId,
      repoPath,
      totalFiles: repoFiles.length,
      totalChunks: chunks.length,
      embedded: embeddedChunks.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
