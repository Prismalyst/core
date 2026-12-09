import { PrismaExpression } from '../../types/prisma.types.js';
import { RuleOptions, RuleReturnType, RuleWithoutFunction } from '../../types/rule.eslint.types.js';

import { isExpressionInIgnoredFiles } from '../utils/is-expression-in-ignored-files.js';

// Works just with CallExpressions:
// Prisma.raw(`SELECT id FROM "User" WHERE id = ${id};`);
export function noUnsafePrismaRaw(
  expression: Pick<PrismaExpression, 'filename' | 'method' | 'args'>,
  rule: RuleWithoutFunction,
  options: RuleOptions,
): RuleReturnType {
  const isRuleMethod = rule.methods.includes(expression.method);

  if (!isRuleMethod) return { isTriggered: false };

  const isInIgnoredFiles = isExpressionInIgnoredFiles(expression.filename, options.ignoredFiles);

  if (isInIgnoredFiles) return { isTriggered: false };

  const firstArg = expression.args[0];

  if (firstArg?.value === undefined) return { isTriggered: false };

  const firstArgNode = firstArg.node;
  const firstArgValue = firstArg.value;

  if (typeof firstArgValue === 'string') return { isTriggered: false };

  return {
    isTriggered: true,
    nodeToHighlight: firstArgNode,
  };
}
