# Surveil — v1 Scope

## Problem

Debugging "works in dev, broken in SIT" means logging in and out of separate AWS child accounts and opening the same services (CloudWatch, ECS, Lambda) in each, comparing by memory. Slow and tedious.

## Goal

One screen to compare environments side by side, cutting cross-env debugging from minutes of console-hopping to seconds.

## Typical root causes the tool must surface

1. A change deployed (via CI/CD) to dev but not yet promoted to SIT -> config/version drift.
2. Something failing internally in one env (e.g. wrong DB URL) -> visible in logs when the same request is sent to both envs.

## Decisions

| Area | Decision |
|---|---|
| Users | Personal tool for now; design so it can be shared with teammates later without a rewrite |
| Accounts | dev, SIT, UAT — compare N at once. **Prod excluded.** Single region |
| Auth | Uses standard AWS profiles (~/.aws/config). Now: per-account access keys (no MFA). Later: one identity + read-only assume-role (`EnvCompareReadOnly`) per child account, ideally deployed via existing IaC templates/pipeline. Tool never stores credentials |
| Services (v1) | ECS on Fargate (~20–25 services/account), Lambda (~50 functions/account), CloudWatch Logs |
| Config view | Side-by-side with differences highlighted. "What's deployed" first: image tag/digest, task definition revision, Lambda version/alias, last deploy time. Then env vars, CPU/memory, runtime, IAM role, networking |
| Secrets | Values shown unmasked (personal/local). Nothing cached to disk. Revisit masking before sharing |
| Log view | Same time window + filter across envs. User-configurable search key/value (correlationId, traceId, ...) across all relevant log groups to follow one request through every service. No automatic log diff — user compares |
| Log format | Likely plain text (slf4j / Python logging defaults). Support both: JSON -> field match; plain text -> value pattern match with key as hint |
| Permissions | Read-only. Restart/rollback of containers = possible later phase |
| Scale | ~75 resources x 3 accounts — small. Fetch live; no database or background sync needed |

## Open items

- Confirm log format (open a log event in CloudWatch: expandable fields = JSON).
- Get the assume-role setup into child accounts (needs IAM admin / platform team) — not a blocker.
- Next: tech stack discussion (local web app vs desktop, language, comparison UX).
