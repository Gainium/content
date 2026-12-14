---
id: 1067
name: Unlimited Trading on Aster
slug: unlimited-trading-aster
description: >-
  How unlimited trading works on Aster: on the Free integration a 0.045% builder
  fee is added to your orders and your bots use no credits. Paid plans can
  connect without the fee. What happens if you remove the approval.
createdAt: '2026-12-14T00:00:00.000Z'
updatedAt: '2026-12-14T00:00:00.000Z'
publishedAt: '2026-12-14T00:00:00.000Z'
locale: en
categories:
  - exchanges-apis
  - trading-bots
difficulty: beginner
tags:
  - aster
  - exchange
  - credits
tldr: >-
  Connect Aster with the Free integration and approve Gainium's 0.045% builder
  fee: your Aster bots then run without using credits, on any plan. Paid plans
  can choose the Regular integration instead: no builder fee, and the bots use
  plan credits. If you remove the approval or lower its cap, Aster refuses your
  bots' orders. After about a day Gainium stops sending new ones and tells you.
  Approve the fee again with one signature to carry on.
---

On Aster you can run bots without using credits. In exchange, Gainium adds a small **builder fee** to the orders your bots place there. This is how Aster's builder program lets apps like Gainium earn from the trades they send. No Aster account yet? [Sign up on Aster](https://www.asterdex.com/en/referral/vlaClr).

If you haven't connected Aster yet, start with [Connect to Aster](https://gainium.io/help/connect-to-aster).

## The two integrations

| | Free (approve builder fees) | Regular (for paid users only) |
|---|---|---|
| Builder fee | 0.045% of each order your bots place | None |
| Credits | Your Aster bots use none | Your Aster bots use plan credits |
| Who can choose it | Every plan, Free included | Paid plans |
| Signatures when connecting | Two: API wallet + builder fee | One: API wallet |

Aster charges the builder fee when an order your bots placed fills, buys and sells alike, on top of Aster's own trading fee. On a 1,000 USDT order it is 0.45 USDT. Positions closed by a liquidation or auto-deleveraging are not charged it.

## Paid plans can mix both

The choice is per connection. On a paid plan you can connect Aster on the **Free** integration to keep your credits for other exchanges. You pay the builder fee on Aster and nothing in credits there. Your bots on Binance, Bybit and others keep using credits as before.

To move a connection from one integration to the other, remove it and connect again with the other choice. Stop its bots first: removing a connection stops its bots.

## What your approval allows

When you approve the builder fee, your wallet allows Gainium's builder to charge **at most 0.045%** on your Aster orders. Aster enforces that cap on every order. Gainium can't raise the fee without asking your wallet again.

The approval doesn't let Gainium move or withdraw anything. It only covers the fee on orders.

## Removing the approval

Your wallet can remove the builder approval on Aster at any time, or lower its cap below 0.045%. Here is what happens:

1. Aster refuses every new order from your bots on that connection, because the orders carry a fee you no longer allow. Your open positions and orders already on the book stay as they are.
2. Gainium notices within a few hours. You get a message and an alert, and the connection shows an **Approve fee** button on the Exchanges page.
3. Your bots don't switch to fee-free trading. Gainium keeps trying the refused orders, less and less often.
4. **After about a day, Gainium gives up on new orders**: base orders, DCA orders and grid levels aren't sent again, a skipped DCA order is listed on its deal, and you get a message. Closing orders (take profit, stop loss) are still tried once every 6 hours, for up to 30 days. After that, close the position yourself from the deal.

To start trading again, click **Approve fee** and sign once in your wallet. Orders Gainium was still trying go out again. Orders it had already given up are not sent on their own: you can place a skipped DCA order by hand from its deal.

If you'd rather not pay the builder fee at all, remove the connection and connect again on the **Regular** integration. That needs a paid plan.
