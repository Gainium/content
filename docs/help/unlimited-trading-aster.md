---
id: 1067
name: Unlimited Trading on Aster
slug: unlimited-trading-aster
description: >-
  How unlimited trading works on Aster spot and futures: on the Free integration
  a builder fee (0.07% on spot, 0.045% on futures) is added to your orders and
  your bots use no credits. Paid plans can connect without the fee. What happens
  if you remove the approval.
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
  Connect Aster with the Free integration and approve Gainium's builder fee,
  0.07% on spot and 0.045% on futures: your Aster bots then run without using
  credits, on any plan. One connection covers both markets. Paid plans can
  choose the Regular integration instead: no builder fee, and the bots use plan
  credits. If you remove an approval or lower its cap, Aster refuses your bots'
  orders in that market. After about a day Gainium stops sending new ones and
  tells you. Approve the fee again from the connection to carry on.
---

On Aster you can run bots without using credits, on spot and on futures. In exchange, Gainium adds a small **builder fee** to the orders your bots place there. This is how Aster's builder program lets apps like Gainium earn from the trades they send. No Aster account yet? [Sign up on Aster](https://www.asterdex.com/en/referral/vlaClr).

If you haven't connected Aster yet, start with [Connect to Aster](https://gainium.io/help/connect-to-aster).

## The two integrations

| | Free (approve builder fees) | Regular (for paid users only) |
|---|---|---|
| Builder fee on spot | 0.07% of each order your bots place | None |
| Builder fee on futures | 0.045% of each order your bots place | None |
| Credits | Your Aster bots use none | Your Aster bots use plan credits |
| Who can choose it | Every plan, Free included | Paid plans |
| What your wallet approves | The API wallet and the builder fee for each market you pick | The API wallet |
| Wallet prompts when connecting | Two (a third only if Aster did not record the spot fee) | One |

Pick **Aster Spot & Futures** and one connection covers both markets; the integration you pick applies to both. A Free connection to futures only approves only the futures fee, and the spot fee is asked for when you add spot to it.

Aster charges the builder fee when an order your bots placed fills, buys and sells alike, on top of Aster's own trading fee. On a 1,000 USDT order it is 0.70 USDT on spot and 0.45 USDT on futures. Futures positions closed by a liquidation or auto-deleveraging are not charged it.

## Paid plans can mix both

The choice is per connection. On a paid plan you can connect Aster on the **Free** integration to keep your credits for other exchanges. You pay the builder fee on Aster and nothing in credits there. Your bots on Binance, Bybit and others keep using credits as before.

To move a connection from one integration to the other, remove it and connect again with the other choice. Stop its bots first: removing a connection stops its bots.

## What your approval allows

When you approve the builder fee, your wallet allows Gainium's builder to charge **at most 0.07%** on your Aster spot orders and **at most 0.045%** on your futures orders. Aster keeps the two approvals separately and enforces each cap on every order. The futures fee is approved in its own wallet prompt; the spot fee is approved in the same prompt as the API wallet. Gainium can't raise the fee without asking your wallet again.

The approval doesn't let Gainium move or withdraw anything. It only covers the fee on orders.

## Removing the approval

Your wallet can remove a builder approval on Aster at any time, or lower its cap below the fee above. Spot and futures have their own approvals, so you can remove one and keep the other. Here is what happens in the market whose approval is gone:

1. Aster refuses every new order your bots send to that market on that connection, because the orders carry a fee you no longer allow. Bots in the other market keep trading. Your open positions and orders already on the book stay as they are.
2. Gainium notices within a few hours. You get a message and an alert, and the connection shows an **Approve fee** button on the Exchanges page.
3. Your bots don't switch to fee-free trading. Gainium keeps trying the refused orders, less and less often.
4. **After about a day, Gainium gives up on new orders**: base orders, DCA orders and grid levels aren't sent again, a skipped DCA order is listed on its deal, and you get a message. Closing orders (take profit, stop loss) are still tried once every 6 hours, for up to 30 days. After that, close the position yourself from the deal.

To start trading again, click **Approve fee** and sign in your wallet: one prompt for each market the connection trades (two for spot and futures, one for a single market). Orders Gainium was still trying go out again. Orders it had already given up are not sent on their own: you can place a skipped DCA order by hand from its deal.

If you'd rather not pay the builder fee at all, remove the connection and connect again on the **Regular** integration. That needs a paid plan.
