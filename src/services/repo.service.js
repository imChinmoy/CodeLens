import simpleGit from 'simple-git';
import fs from 'fs-extra';

const git = simpleGit();

export const cloneRepo = async (repoUrl, repoId) => {
  try {
    const repoPath = `./repos/${repoId}`;

    console.log('🧹 Cleaning old repo if exists:', repoPath);
    await fs.remove(repoPath);

    console.log('⬇️ Cloning repo:', repoUrl);
    await git.clone(repoUrl, repoPath);

    console.log('✅ Repo cloned successfully at:', repoPath);
    return repoPath;
  } catch (err) {
    console.error('❌ Repo cloning failed:', err.message);
    throw new Error('Failed to clone GitHub repository');
  }
};
