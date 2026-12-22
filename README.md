# Afterhours billing demo

**Six date and timezone bugs are seeded on purpose.** This TypeScript library uses only synthetic data. Do not use it for real billing.

Node 22.18+ runs the source directly. No dependencies or installation required.

```sh
npm test                         # TZ=UTC node --test; all cases should pass
TZ=America/New_York node --test  # expected failures, including both DST changes
TZ=Asia/Tokyo node --test        # expected failures, including date-picker saves
```

`billing.test.js` runs every case in `afterhours.targets.json` with `node:test`. Each target names a module relative to the manifest, an export, and a value kind. Cases supply positional JSON `args` and an `expected` result. Months are one-based. Functions use no live clock or external state beyond the process timezone.

| Seeded export | Intended behavior |
| --- | --- |
| `saveDueDate` | Preserve the selected calendar date. |
| `dueDay` | Extract the numeric day from a date-only string. |
| `monthlyDueDate` | Clamp the billing day to the last day of the requested month. |
| `annualExpiry` | Use next year's anniversary, falling back to February 28 for leap day. |
| `importPaymentTime` | Treat the processor's offset-free timestamps as UTC. |
| `nextReminder` | Keep the same local hour and minute tomorrow, even across DST. |

`normalizeTransaction` is the correct control: it preserves the instant while converting an offset timestamp to UTC.

`paymentBusinessDate` is marked `needs-human`. The tests provisionally use the UTC date. If reporting should use the date at the supplied offset instead, the crossing-midnight case shows that result as `alternative`.

Licensed under Apache-2.0. See LICENSE.
