import fs from 'fs';
import path from 'path';

export function getLatestWebinarImage() {
  const directoryPath = path.join(process.cwd(), 'src', 'components', 'webinars');

  if (!fs.existsSync(directoryPath)) {
    return null;
  }

  const files = fs.readdirSync(directoryPath).filter((file) => !file.startsWith('.'));

  if (files.length === 0) {
    return null;
  }

  const filesWithStats = files
    .map((file) => {
      const filePath = path.join(directoryPath, file);
      const stats = fs.statSync(filePath);

      return {
        name: file,
        mtime: stats.mtime.getTime(),
      };
    })
    .sort((a, b) => b.mtime - a.mtime);

  const latestImage = filesWithStats[0];

  return {
    fileName: latestImage.name,
    publicPath: `/api/webinars/latest?file=${encodeURIComponent(latestImage.name)}`,
  };
}
