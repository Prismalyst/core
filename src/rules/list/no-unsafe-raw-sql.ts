import { PrismaExpression } from '../../types/prisma.types.js';
import { RuleOptions, RuleReturnType, RuleWithoutFunction } from '../../types/rule.eslint.types.js';

import { isExpressionInIgnoredFiles } from '../utils/is-expression-in-ignored-files.js';

export function noUnsafeRawSQL(
  expression: Pick<PrismaExpression, 'node' | 'filename' | 'method'>,
  rule: RuleWithoutFunction,
  options: RuleOptions,
): RuleReturnType {
  const isInIgnoredFiles = isExpressionInIgnoredFiles(expression.filename, options.ignoredFiles);

  if (isInIgnoredFiles) return { isTriggered: false };

  // Using unsafe SQL methods is a security risk by definition
  const isRuleMethod = rule.methods.includes(expression.method);

  if (isRuleMethod) return { isTriggered: true, nodeToHighlight: expression.node };

  return { isTriggered: false };
}
