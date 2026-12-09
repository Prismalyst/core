import type { PrismaExpression } from '../../types/prisma.types.js';
import type {
  RuleOptions,
  RuleReturnType,
  RuleWithoutFunction,
} from '../../types/rule.eslint.types.js';

import { isExpressionInIgnoredFiles } from '../utils/is-expression-in-ignored-files.js';

export function noDisconnectInRequestFlow(
  expression: Pick<PrismaExpression, 'node' | 'method' | 'filename'>,
  rule: RuleWithoutFunction,
  options: RuleOptions,
): RuleReturnType {
  const isRuleMethod = rule.methods.includes(expression.method);

  if (!isRuleMethod) return { isTriggered: false };

  const ignoredFiles = options.ignoredFiles;

  const isInIgnoredFile = isExpressionInIgnoredFiles(expression.filename, ignoredFiles);

  if (isInIgnoredFile) return { isTriggered: false };

  return { isTriggered: true, nodeToHighlight: expression.node };
}
