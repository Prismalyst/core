import { PrismaExpression } from '../../types/prisma.types.js';
import { RuleOptions, RuleReturnType, RuleWithoutFunction } from '../../types/rule.eslint.types.js';

import { isExpressionInIgnoredFiles } from '../utils/is-expression-in-ignored-files.js';

export function noFloatingPrismaPromise(
  expression: Pick<
    PrismaExpression,
    'node' | 'filename' | 'method' | 'prismaContext' | 'expressionContext'
  >,
  rule: RuleWithoutFunction,
  options: RuleOptions,
): RuleReturnType {
  const isRuleMethod = rule.methods.includes(expression.method);

  if (!isRuleMethod) return { isTriggered: false };

  const isInIgnoredFiles = isExpressionInIgnoredFiles(expression.filename, options.ignoredFiles);

  if (isInIgnoredFiles) return { isTriggered: false };

  const isFloatingPrismaPromise = expression.prismaContext.isFloatingPrismaPromise;
  const isExpressionInsideAwaitExpression =
    expression.expressionContext.isExpressionInsideAwaitExpression;

  if (isFloatingPrismaPromise && !isExpressionInsideAwaitExpression)
    return { isTriggered: true, nodeToHighlight: expression.node };

  return { isTriggered: false };
}
