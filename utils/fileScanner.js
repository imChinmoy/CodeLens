import fs from 'fs';
import path from 'path';

const SKIP_FOLDERS = ['node_modules', '.git', 'dist', 'build', '.next', 'out'];

const SKIP_EXTENSIONS = [
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.svg',
  '.ico',
  '.webp',
  '.mp4',
  '.mp3',
  '.zip',
  '.tar',
  '.gz',
  '.exe',
  '.dll',
];

const isAllowedFile = filePath => {
  const ext = path.extname(filePath).toLowerCase();
  return !SKIP_EXTENSIONS.includes(ext);
};

export const scanRepoFiles = (dir, collectedFiles = []) => {
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      if (SKIP_FOLDERS.includes(item)) {
        console.log('⏭️ Skipping folder:', fullPath);
        continue;
      }
      scanRepoFiles(fullPath, collectedFiles); // recurse
    } else {
      if (!isAllowedFile(fullPath)) {
        console.log('⏭️ Skipping file:', fullPath);
        continue;
      }
      collectedFiles.push(fullPath);
    }
  }

  return collectedFiles;
};
