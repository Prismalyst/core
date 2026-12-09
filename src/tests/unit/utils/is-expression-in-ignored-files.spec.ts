import { describe, expect, it } from 'vitest';

import { isExpressionInIgnoredFiles } from '../../../rules/utils/is-expression-in-ignored-files.js';

describe('isExpressionInIgnoredFiles', () => {
  it('matches a nested path with a recursive glob', () => {
    expect(isExpressionInIgnoredFiles('src/tests/example.spec.ts', ['src/tests/**/*.ts'])).toBe(
      true,
    );
  });

  it('matches a basename pattern in any directory', () => {
    expect(isExpressionInIgnoredFiles('src/tests/example.spec.ts', ['*.spec.*'])).toBe(true);
  });

  it('matches brace expansion patterns', () => {
    expect(
      isExpressionInIgnoredFiles('src/tests/example.spec.tsx', ['src/tests/**/*.{ts,tsx}']),
    ).toBe(true);
  });

  it('matches a recursive glob with no nested subdirectories', () => {
    expect(isExpressionInIgnoredFiles('src/tests/example.ts', ['src/tests/**/*.ts'])).toBe(true);
  });

  it('matches when any configured pattern matches', () => {
    expect(
      isExpressionInIgnoredFiles('src/tests/example.spec.ts', [
        'src/**/*.tsx',
        'src/tests/**/*.ts',
      ]),
    ).toBe(true);
  });

  it('returns false when no pattern matches', () => {
    expect(
      isExpressionInIgnoredFiles('src/tests/example.spec.ts', ['src/**/*.tsx', '*.test.*']),
    ).toBe(false);
  });

  it('returns false when there are no ignored patterns', () => {
    expect(isExpressionInIgnoredFiles('src/tests/example.spec.ts', [])).toBe(false);
  });

  it('matches filenames with Windows path separators', () => {
    expect(isExpressionInIgnoredFiles('src\\tests\\example.spec.ts', ['src/tests/**/*.ts'])).toBe(
      true,
    );
  });

  it('normalizes redundant project-relative path segments', () => {
    expect(isExpressionInIgnoredFiles('src/./tests//example.spec.ts', ['src/tests/**/*.ts'])).toBe(
      true,
    );
  });
});
