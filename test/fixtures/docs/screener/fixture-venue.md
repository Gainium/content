---
title: "Fixture venue"
slug: fixture-venue
description: "Coins on a fixture venue."
h1: "Fixture venue screener"
question: "Which fixture coins trade on the venue?"
updated: "2026-12-01"
view:
  filters:
    - { column: exchanges, op: in, value: [binance, binanceUsdm] }
    - { column: symbol, op: eq, value: btc }
  sort: { column: absChange24h, desc: false }
faq:
  - q: "Venue question?"
    a: "Venue answer."
---

Fixture venue body.
