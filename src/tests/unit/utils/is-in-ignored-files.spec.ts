import { describe, expect, it } from 'vitest';

import { isInIgnoredFiles } from '../../../rules/utils/is-in-ignored-files.js';

describe('isInIgnoredFiles', () => {
  it('matches a nested path with a recursive glob', () => {
    expect(isInIgnoredFiles('src/tests/example.spec.ts', ['src/tests/**/*.ts'])).toBe(true);
  });

  it('matches a basename pattern in any directory', () => {
    expect(isInIgnoredFiles('src/tests/example.spec.ts', ['*.spec.*'])).toBe(true);
  });

  it('matches brace expansion patterns', () => {
    expect(isInIgnoredFiles('src/tests/example.spec.tsx', ['src/tests/**/*.{ts,tsx}'])).toBe(true);
  });

  it('matches a recursive glob with no nested subdirectories', () => {
    expect(isInIgnoredFiles('src/tests/example.ts', ['src/tests/**/*.ts'])).toBe(true);
  });

  it('matches when any configured pattern matches', () => {
    expect(
      isInIgnoredFiles('src/tests/example.spec.ts', ['src/**/*.tsx', 'src/tests/**/*.ts']),
    ).toBe(true);
  });

  it('returns false when no pattern matches', () => {
    expect(isInIgnoredFiles('src/tests/example.spec.ts', ['src/**/*.tsx', '*.test.*'])).toBe(
      false,
    );
  });

  it('returns false when there are no ignored patterns', () => {
    expect(isInIgnoredFiles('src/tests/example.spec.ts', [])).toBe(false);
  });

  it('matches filenames with Windows path separators', () => {
    expect(isInIgnoredFiles('src\\tests\\example.spec.ts', ['src/tests/**/*.ts'])).toBe(true);
  });

  it('normalizes redundant project-relative path segments', () => {
    expect(isInIgnoredFiles('src/./tests//example.spec.ts', ['src/tests/**/*.ts'])).toBe(true);
  });
});
