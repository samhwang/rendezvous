# 30/11/2026 - Simplify Route

## The Problem

**
A hiking route is a list of `"N"`, `"S"`, `"E"`, and `"W"` steps. Whenever two adjacent steps go in opposite directions, they cancel each other out. Repeatedly cancel such pairs until none remain, then return the simplified route in order.
**

Example:

```text
simplifyRoute(["N", "E", "W", "S", "W"])
> ["W"] // E/W cancel, then N/S cancel

simplifyRoute(["N", "N", "S", "E", "W", "W"])
> ["N", "W"]

simplifyRoute(["N", "E", "W", "S"])
> []

simplifyRoute(["N", "E", "S", "W"])
> ["N", "E", "S", "W"]
```

## Assumption (if any)

## Commands

```shell
pnpm run test
```
