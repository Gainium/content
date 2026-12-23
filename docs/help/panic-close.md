---
id: 1070
name: Panic Close
slug: panic-close
description: >-
  Stop every bot, close every deal and position, and sell all your coins to a
  stablecoin in one step, by hand or from an automation.
createdAt: '2026-12-22T00:00:00.000Z'
updatedAt: '2026-12-23T00:00:00.000Z'
publishedAt: '2026-12-22T00:00:00.000Z'
locale: en
categories:
  - platform
  - walkthrough-guides
difficulty: beginner
tags:
  - automation
  - bot
  - exchange
tldr: >-
  Panic close takes your whole account to a stablecoin: it stops every bot,
  closes every deal, cancels open orders, closes futures positions and sells
  your coins at market price, on the exchanges you tick. That includes coins
  you bought outside Gainium. Find it in Settings → Danger Zone, or add it as an
  action of an automation. It can't be undone. Coins in earn, staking or
  funding wallets and amounts under the exchange minimum stay where they are.
---

**Panic close** is the emergency exit for your whole account. In one step it:

1. stops every bot;
2. closes every open deal, including trading terminal deals;
3. cancels every order still open on your exchanges;
4. closes every futures position, whoever opened it;
5. sells every remaining spot coin to a stablecoin.

> **It also sells coins you bought outside Gainium.** Everything in the spot wallet of a ticked exchange is sold at market price. This can't be undone. Untick an exchange to leave it alone.

It works on the mode you are in: in paper trading only your paper account is closed, in live trading only your live one. If you want to see what it does first, run it on paper.

To close a single bot, stop it and choose to close its deals by market instead.

## Start a panic close

1. Go to **Settings → Danger Zone** and click **Panic close**.

![The Danger Zone in Settings, with Panic close at the top](https://content.gainium.io/images/content/help/panic-close__danger-zone.webp)

2. Choose what to **sell everything to**: USDT, USDC, FDUSD or DAI.
3. Check the **exchanges**. All of them are ticked. Each line shows what will be closed there and what the coins are worth.
4. Read **What stays**: what Gainium can't sell, and why.
5. Type **PANIC** and click **Panic close**.

![The confirmation: the stablecoin, the exchanges with their bots, deals, positions and coins, what stays, and the word to type](https://content.gainium.io/images/content/help/panic-close__confirm.webp)

## While it runs

The window shows the progress on each exchange. You can close it, or the browser: the panic close goes on by itself. While it runs, a red bar on every page shows it, with a **View** button to open the window again.

![A panic close in progress, with the bots stopped and deals closed on each exchange](https://content.gainium.io/images/content/help/panic-close__running.webp)

Most accounts are done within a few minutes. An order the exchange refuses is sent again. After 15 minutes a panic close ends, even if something could not be closed.

## The result

At the end you see how much you hold now and what stayed, and you get a message by Telegram and email. You can turn those off under **Panic close** in **Settings → Notification Preferences**.

![A finished panic close, with every exchange done and the amount you now hold](https://content.gainium.io/images/content/help/panic-close__result.webp)

If something is **still open**, it is listed with the exchange's reason. Close it on the exchange, or click **Try again**.

## What it can't sell

| What stays | Why |
|---|---|
| Coins in earn, staking or funding wallets | Gainium has no access to them |
| Collateral in a futures wallet, such as BTC in a coin-margined account | Gainium can't move coins between wallets |
| Very small amounts | They are under the exchange's minimum order |
| Stablecoins and fiat you already hold | They are left as they are |

**Which stablecoin you get.** If an exchange has no market for a coin in the stablecoin you chose, the coin is sold to another stablecoin, if needed through BTC, ETH or BNB. A coin that only trades against fiat, such as EUR, is sold for that fiat and stays there.

**No BTC.** You can't choose BTC as the target, because it isn't an exit from the market.

## Can something buy again?

- Your bots are stopped and stay stopped until you start them.
- [Automations](https://gainium.io/help/automations) that start a bot or a deal are switched off, and the result names them.
- A webhook from outside, for example a TradingView alert, can still start a bot. Pause those alerts yourself. A deal opened that way during a panic close is left alone.

## From an automation

Add **Panic close** as an action of an [automation](https://gainium.io/help/automations) to run it when a condition is met, for example when the Fear & Greed Index drops below 10 or your USDT balance falls under an amount you choose. It needs a paid plan.

Each time you pick the action, a warning tells you what it does before it is added.

![The warning shown when you pick the Panic close action](https://content.gainium.io/images/content/help/panic-close__automation-add.webp)

![The Panic close action in an automation: the stablecoin, the exchanges and the warning](https://content.gainium.io/images/content/help/panic-close__automation-action.webp)

You also confirm every time you save: type **PANIC** and click **Allow and save**.

![Saving an automation with a Panic close asks you to type PANIC](https://content.gainium.io/images/content/help/panic-close__automation-confirm.webp)

- **It doesn't ask you again when it fires.** The one exception is your own Telegram command, where the bot asks you to confirm.
- **It fires once** and then switches itself off, so it can't sell again what you buy back later.
- With all exchanges ticked, it also covers exchanges you connect later.
- It can't be combined with *Start bot* or *Start deal*, or with a *Bot event* condition.
- If it could not start, the automation is paused and you get a message that says so.

### Your own Telegram command

The Gainium bot has no panic command of its own. To start a panic close from your phone, create an automation with a [Telegram command](https://gainium.io/help/automations#telegram-command-paid-plans) condition, for example `/panic`, and the **Panic close** action. The bot shows what will be closed and waits for your **Confirm**. Anyone with access to your Telegram can do the same.

After it has run, the automation is switched off. Switch it on again to use the command another time.

> Automations are in beta. Don't rely on an automated panic close as your only protection. Keep stop losses on your bots.

## FAQ

### Will I get the prices I saw in the confirmation?

Not exactly. Everything is sold at market price, one order after another, so large amounts and coins with little trading can sell for less.

### Can I stop it halfway?

No. What is closed or sold can't be reversed.

### Are my bots deleted?

No. They are stopped, with their settings and history. Start them again whenever you like.

### Is it in the self-hosted edition, the API or on Telegram?

It is part of the Gainium Cloud dashboard, not of the self-hosted edition or the API. On Telegram you can [create your own command](#your-own-telegram-command) for it.
