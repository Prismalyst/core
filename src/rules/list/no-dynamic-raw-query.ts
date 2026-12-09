import type { PrismaExpression } from '../../types/prisma.types.js';
import type {
  RuleOptions,
  RuleReturnType,
  RuleWithoutFunction,
} from '../../types/rule.eslint.types.js';

import { isExpressionInIgnoredFiles } from '../utils/is-expression-in-ignored-files.js';
import { isTemplateNode } from '../utils/is-template-node.js';

export function noDynamicRawQuery(
  expression: Pick<PrismaExpression, 'filename' | 'method' | 'args'>,
  rule: RuleWithoutFunction,
  options: RuleOptions,
): RuleReturnType {
  const isRuleMethod = rule.methods.includes(expression.method);

  if (!isRuleMethod) return { isTriggered: false };

  const isInIgnoredFiles = isExpressionInIgnoredFiles(expression.filename, options.ignoredFiles);

  if (isInIgnoredFiles) return { isTriggered: false };

  const firstArg = expression.args[0];

  if (!firstArg) return { isTriggered: false };

  const isTemplate = isTemplateNode(firstArg.value);

  if (isTemplate) return { isTriggered: true, nodeToHighlight: firstArg.node };

  return { isTriggered: false };
}
