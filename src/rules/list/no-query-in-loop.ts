import type { PrismaExpression } from '../../types/prisma.types.js';
import type {
  RuleOptions,
  RuleReturnType,
  RuleWithoutFunction,
} from '../../types/rule.eslint.types.js';

import { isExpressionInIgnoredFiles } from '../utils/is-expression-in-ignored-files.js';

export function noQueryInLoop(
  expression: Pick<PrismaExpression, 'node' | 'filename' | 'method' | 'expressionContext'>,
  rule: RuleWithoutFunction,
  options: RuleOptions,
): RuleReturnType {
  const isRuleMethod = rule.methods.includes(expression.method);

  if (!isRuleMethod) return { isTriggered: false };

  const isInIgnoredFiles = isExpressionInIgnoredFiles(expression.filename, options.ignoredFiles);

  if (isInIgnoredFiles) return { isTriggered: false };

  const isExpressionInsideLoop = expression.expressionContext.isExpressionInsideLoop;

  if (isExpressionInsideLoop) return { isTriggered: true, nodeToHighlight: expression.node };

  return { isTriggered: false };
}
