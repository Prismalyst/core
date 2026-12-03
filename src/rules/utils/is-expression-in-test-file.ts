const TEST_FILE_MARKERS = [
  '.test.',
  '.spec.',
  '-test.',
  '_test.',
  '-spec.',
  '_spec.',
  '.e2e.',
  '.cy.',
] as const;

export function isExpressionInTestFile(filename: string): boolean {
  const normalizedFilename = filename.toLowerCase();

  return TEST_FILE_MARKERS.some((marker) => normalizedFilename.includes(marker));
}
