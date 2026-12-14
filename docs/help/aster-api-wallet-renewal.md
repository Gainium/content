---
id: 1068
name: Renew your Aster API wallet
slug: aster-api-wallet-renewal
description: >-
  The Gainium API wallet on Aster is valid for 360 days and trades both spot
  and futures. How Gainium reminds you before it expires, what happens if it
  does, and how to renew it with one signature.
createdAt: '2026-12-14T00:00:00.000Z'
updatedAt: '2026-12-14T00:00:00.000Z'
publishedAt: '2026-12-14T00:00:00.000Z'
locale: en
categories:
  - exchanges-apis
difficulty: beginner
tags:
  - aster
  - exchange
  - web3
tldr: >-
  Your Aster connection trades spot and futures through one API wallet that is
  valid for 360 days. Gainium reminds you 14, 3 and 1 days before it expires and shows an
  "Expires in N d" button on the connection. Click it, sign once in your
  wallet, and the API wallet is valid for another 360 days, for spot and
  futures alike. Renew before it expires and your bots keep running without a
  break.
---

Your Aster connection trades through a Gainium **API wallet** that your main wallet approved. The same API wallet trades your Aster spot and futures accounts, so there is one expiry date and one renewal for both. Aster lets an API wallet live for about a year, so Gainium approves it for **360 days**. After that, Aster refuses its orders until you renew it.

## How Gainium reminds you

Gainium checks your API wallet with Aster several times a day.

- **In the last two weeks**, the connection shows an **Expires in N d** button on the Exchanges page and next to your bots.
- You get a message and an alert **14 days, 3 days and 1 day** before the expiry date, and on the day itself.
- If it expires anyway, the button turns into **Renew wallet**, and you get reminders 3 and 7 days later.

## Renew it

1. Click **Expires in N d** or **Renew wallet** on the connection.
2. Click **Renew wallet** in the dialog and pick the wallet you connected with.
3. Sign once.

The API wallet is valid for another 360 days, on spot and on futures. Renew before the expiry date and your bots keep running without a break. Renew after it and Gainium sends the orders it was still trying.

## While the API wallet is expired

Aster refuses every order from your bots on that connection, spot and futures alike. Your open positions and orders already on the book stay as they are.

- **After about a day, Gainium gives up on new orders**: base orders, DCA orders and grid levels aren't sent again, a skipped DCA order is listed on its deal, and you get a message.
- **Closing orders** (take profit, stop loss) are still tried once every 6 hours, for up to 30 days. After that, close the position yourself from the deal.

Renewing sends the orders Gainium was still trying. Orders it had already given up are not sent on their own: you can place a skipped DCA order by hand from its deal.

Renewing costs no gas, moves no funds and doesn't change your integration or your builder fee approval.

## One wallet, several connections

Aster keeps one Gainium API wallet per main wallet. If you have more than one Aster connection on the same wallet, renewing one moves all of them to the new API wallet.

## "Aster no longer recognises your API wallet"

You'll see this when Aster has dropped the API wallet before its expiry date. That happens if you removed it on Aster, or if you approved a new API wallet with the same name somewhere else. Renew it the same way, with one signature. Until you do, Aster refuses your bots' orders, as described in [While the API wallet is expired](#while-the-api-wallet-is-expired).
