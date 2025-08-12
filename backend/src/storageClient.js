
import fs from 'fs';
import path from 'path';

const UPLOADS_DIR = path.join(process.cwd(), 'backend', 'src', 'uploads');

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Save a buffer to local storage
export async function putObject(objectName, buffer) {
  const dest = path.join(UPLOADS_DIR, objectName);
  await fs.promises.writeFile(dest, buffer);
  return { objectName, path: dest };
}

// Read a file path (for download streaming)
export function getObjectPath(objectName) {
  const p = path.join(UPLOADS_DIR, objectName);
  if (!fs.existsSync(p)) throw new Error('Not found');
  return p;
}

// Copy file (used by worker to create converted file)
export async function copyObject(srcName, destName) {
  const src = path.join(UPLOADS_DIR, srcName);
  const dest = path.join(UPLOADS_DIR, destName);
  await fs.promises.copyFile(src, dest);
  return dest;
}
