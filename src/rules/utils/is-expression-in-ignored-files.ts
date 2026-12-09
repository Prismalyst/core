import { minimatch } from 'minimatch';
import path from 'node:path';

export function isExpressionInIgnoredFiles(filename: string, ignoredFiles: string[]) {
  const normalizedFilename = path.posix.normalize(filename.replaceAll('\\', '/'));

  return ignoredFiles.some((pattern) =>
    minimatch(normalizedFilename, pattern, { matchBase: true }),
  );
}
