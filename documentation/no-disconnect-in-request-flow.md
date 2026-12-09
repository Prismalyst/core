# `no-disconnect-in-request-flow`

Report `$disconnect` calls outside explicitly allowed files. Keep disconnection in the application's
lifecycle handling instead of repeating it after each request.

## Rule details

- **Methods:** `$disconnect`.
- **Requires schema:** No.
- **Reports:** every matching call unless its file is exempt.
- **Allows:** files matching a configured `ignoredFiles` pattern.

The whole `$disconnect` call is highlighted. Despite its name, the rule does not detect whether a
call is part of a request: module-scope calls, test files, and shutdown callbacks are checked unless
their paths match `ignoredFiles`.

## Options

| Property       | Type       | Required | Meaning                                         |
| -------------- | ---------- | -------- | ----------------------------------------------- |
| `ignoredFiles` | `string[]` | Yes      | Glob patterns for files that should be allowed. |

Example core options, used below:

```ts
const options = {
  ignoredFiles: ['**/scripts/shutdown.ts'],
};
```

The core supplies no defaults. `ignoredFiles` uses glob matching against normalized file paths; a
pattern without a slash can match the same basename in any directory. Test files are not exempt
unless they match one of the configured patterns.

## Examples

### Reported

```ts
// src/users.service.ts
async function getUsers() {
  try {
    return await prisma.user.findMany({ take: 20 });
  } finally {
    await prisma.$disconnect();
  }
}
```

```ts
// src/lifecycle.ts: a shutdown callback is not automatically exempt.
async function shutdown() {
  await prisma.$disconnect();
}
```

```ts
// src/users.spec.ts: test files have no special exemption.
afterAll(async () => {
  await prisma.$disconnect();
});
```

### Not reported

```ts
// scripts/shutdown.ts: allowed by ignoredFiles in the example options.
await prisma.$disconnect();
```

## Limits

The rule uses method and filename checks only. It does not inspect function names, lifecycle hooks,
or framework request handlers. Place legitimate shutdown calls in a narrowly scoped ignored file.
Broad glob patterns can exempt more files than intended.

## References

- [Implementation](../src/rules/list/no-disconnect-in-request-flow.ts)
- [Unit tests](../src/tests/unit/rules/no-disconnect-in-request-flow.spec.ts)
- [All rules](../README.md#rules)
