import type { PrismaExpression } from '../../types/prisma.types.js';
import type {
  RuleOptions,
  RuleReturnType,
  RuleWithoutFunction,
} from '../../types/rule.eslint.types.js';

import { isExpressionInIgnoredFiles } from '../utils/is-expression-in-ignored-files.js';

export function noRootClientInTransaction(
  expression: Pick<PrismaExpression, 'node' | 'filename' | 'method' | 'prismaContext'>,
  rule: RuleWithoutFunction,
  options: RuleOptions,
): RuleReturnType {
  const isRuleMethod = rule.methods.includes(expression.method);

  if (!isRuleMethod) return { isTriggered: false };

  const isInIgnoredFiles = isExpressionInIgnoredFiles(expression.filename, options.ignoredFiles);

  if (isInIgnoredFiles) return { isTriggered: false };

  const isExpressionInsideTransaction = expression.prismaContext.isExpressionInsideTransaction;

  if (!isExpressionInsideTransaction) return { isTriggered: false };

  const transactionType = expression.prismaContext.transactionType;
  const clientType = expression.prismaContext.clientType;

  if (transactionType === 'interactive' && clientType === 'prisma')
    return { isTriggered: true, nodeToHighlight: expression.node };

  return { isTriggered: false };
}
