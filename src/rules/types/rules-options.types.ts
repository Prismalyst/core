import { Rule, RuleOptions } from '../../types/rule.eslint.types.js';

import { MaxTakeOptions } from '../list/max-take.js';
import { NoDeepOffsetPaginationOptions } from '../list/no-deep-offset-pagination.js';
import { NoDisconnectInRequestFlowOptions } from '../list/no-disconnect-in-request-flow.js';
import { NoPrismaClientInFunctionOptions } from '../list/no-prisma-client-in-function.js';

type RulesWithOptions = {
  'no-unsafe-raw-sql': RuleOptions;
  'no-dynamic-raw-query': RuleOptions;
  'no-unsafe-prisma-raw': RuleOptions;
  'no-floating-prisma-promise': RuleOptions;
  'require-where-delete-many': RuleOptions;
  'require-where-update-many': RuleOptions;
  'no-query-in-loop': RuleOptions;
  'no-root-client-in-transaction': RuleOptions;
  'no-unindexed-filter': RuleOptions;
  'unstable-pagination': RuleOptions;
  'warn-cascade-delete': RuleOptions;
  'limit-relation-loading': RuleOptions;
  'max-take': RuleOptions<MaxTakeOptions>;
  'no-deep-offset-pagination': RuleOptions<NoDeepOffsetPaginationOptions>;
  'no-prisma-client-in-function': RuleOptions<NoPrismaClientInFunctionOptions>;
  'no-disconnect-in-request-flow': RuleOptions<NoDisconnectInRequestFlowOptions>;
};

export type OptionsByRuleName = Readonly<RulesWithOptions>;

export type RegisteredRule<TRuleName extends keyof OptionsByRuleName = keyof OptionsByRuleName> = {
  [Name in TRuleName]: Rule<OptionsByRuleName[Name]> & {
    name: Name;
  };
}[TRuleName];
