---
title: "Fixture gainers"
slug: fixture-gainers
description: "Coins up the most in 24 hours, fixture."
h1: "Fixture gainers"
question: "Which fixture coins rose the most?"
updated: 2026-12-02
related: ["fixture-venue", "fixture-missing"]
view:
  filters:
    - { column: volume24h, op: gte, value: 1000000 }
    - { column: marketCapRank, op: between, value: [21, 300] }
  sort: { column: change24h, desc: true }
  columns: [symbol, name, price, change24h, volume24h, sparkline7d]
faq:
  - q: "Zebra question one?"
    a: "Zebra answer one."
  - q: "Zebra question two?"
    a: "Zebra answer two."
---

## What the list shows

Zebrafixture gainers body.
