---
id: 1063
name: Coin Lists
slug: coin-lists
description: >-
  Keep named lists of coins, block coins for every bot with a blacklist, add a
  list's coins to a bot in one click, or let a bot follow a list so its pairs
  update when you change the list.
createdAt: '2026-12-09T00:00:00.000Z'
updatedAt: '2026-12-09T00:00:00.000Z'
publishedAt: '2026-12-09T00:00:00.000Z'
locale: en
categories:
  - trading-bots
  - combo-bots
difficulty: beginner
tags:
  - beta
  - bot
  - pairs
  - blacklist
tldr: >-
  Coin lists hold coins (BTC, PEPE, NVDAX), not pairs, so one list works on any
  exchange and quote. One list can be your blacklist: no bot opens a new deal
  on a coin in it, while open deals keep running. In the bot form, "Add from
  list" copies a list's coins as pairs once; the link icon next to a list makes
  the bot follow it instead, so its pairs change when you save a change to the
  list. Built-in lists (Top 20, Top 100, Meme coins, AI, DeFi, tokenized stocks
  and more) are kept up to date by Gainium.
---

Coin lists let you group coins once and reuse the group everywhere: to block coins for all your bots, to fill a multi-pair bot's pairs in one click, or to keep a bot's pairs in sync with a list you maintain.

**Beta:** Coin lists are in beta on Gainium Cloud. Join from [**Settings → Beta Programs**](https://app.gainium.io/settings/beta-programs), or open [Coin lists](https://app.gainium.io/coin-lists) and click **Join**. You can leave the beta at any time from the same page.

A list holds **coins** (`BTC`, `PEPE`, `NVDAX`), not pairs. The exchange and quote come from the bot that uses it, so one "Meme coins" list works on Binance with USDT and on Bybit with USDC.

## The Coin lists page

Once you've joined the beta, open [**Coin lists**](https://app.gainium.io/coin-lists) from the sidebar, from global search, or from **Add from list → Manage lists…** in the bot form.

![The Coin lists page: your own lists on top, with the blacklist first, and the built-in lists below](https://content.gainium.io/images/content/help/coin-lists__page.webp)

- **My lists**: the lists you made. Click a card or use its **⋯** menu to edit, duplicate or delete it.
- **Built-in lists**: read-only lists kept up to date by Gainium. Use the copy button to make your own editable copy.
- The search box finds lists by name or by a coin they contain.

### Create a list

Click **New list**.

![The New list dialog with the name, the blacklist switch, the quote and the coins](https://content.gainium.io/images/content/help/coin-lists__new-list.webp)

- **Name**: up to 60 characters, unique among your lists.
- **Coins**: type or paste them, separated by commas, spaces or new lines (`PEPE, WIF bonk`). **Add coins from…** copies the coins of another list or a built-in list.
- **Quote** (optional): the quote this list is traded against, for example USDC. When a bot uses the list, each coin is paired with this quote. Leave it on **Auto** to use the quote the bot already trades. The quote is shown next to the list name.

You can also add coins from the [Market Screener](https://app.gainium.io/screener): **Add to list** in a coin's **⋯** menu, or select several rows and use the bulk action.

### Built-in lists

| List | What's in it |
|---|---|
| Top 20, Top 100 | The largest coins by market cap, stablecoins left out |
| Meme coins, AI, DeFi, Layer 1, Layer 2, Gaming, Real world assets, DePIN, Privacy, Exchange tokens | Coins of that category, largest market cap first |
| Tokenized stocks | Every stock and ETF token traded on the supported exchanges |

Built-in lists update on their own. Tokenized stocks has several thousand entries because one company trades under several tickers on different exchanges (for example AAPLX and XAAPL), and a blacklist needs all of them.

## The blacklist

Turn on **Use as my blacklist** on one of your lists. From then on, **no bot opens a new deal on a coin in that list**, on live and paper accounts, including deals you start by hand. The bot's log says why the deal was skipped.

- **Open deals are not touched.** A deal already open on a coin you blacklist keeps its DCA orders, take profit and stop loss, and closes normally.
- Coins are matched by coin, not by ticker: blacklisting PEPE also stops `1000PEPEUSDT` on futures.
- In the bot form, blacklisted coins are greyed out in the pair picker and can't be added.
- A change to the blacklist reaches every bot within about 30 seconds.
- You can have one blacklist. Making another list the blacklist moves the role to it.
- Grid bots are not blocked: they don't open deals. The bot form warns when a grid bot uses a blacklisted coin.

Deleting the blacklist allows new deals on those coins again.

## Add a list's coins to a bot

In the DCA or Combo bot form, open **Add from list** under **Trading Pairs**. The **?** next to it explains both options and links to this article.

![The Add from list menu with your lists, the built-in lists and the link icon used to follow a list](https://content.gainium.io/images/content/help/coin-lists__add-from-list.webp)

**Click a list** to copy its coins as pairs on the bot's exchange. Each coin is paired with:

1. the list's quote, if it has one;
2. otherwise the quote the bot's pairs already use;
3. otherwise USDT, or the exchange's most common quote when there is no USDT.

Coins that have no such pair on the exchange, and blacklisted coins, are skipped, and a message names them. This is a **one-time copy**: later changes to the list, and new listings on the exchange, don't change the bot.

## Make a bot follow a list

To keep a bot's pairs in step with a list, click the **link icon** next to the list instead of the list itself. The bot then **follows** the list:

![A bot following the AI coins list: the pair picker is replaced by the list name, its quote and the number of pairs](https://content.gainium.io/images/content/help/coin-lists__following.webp)

- The pair picker is replaced by the list's name, its quote and the number of pairs, the same way a field linked to a [global variable](/help/global-variables) shows the variable. The bot's pairs come from the list, so you can't edit them by hand (from the form or the API) while it follows it.
- **Unlink** turns following off. The bot keeps its current pairs and you can edit them again.
- **N coins skipped** lists the coins that couldn't be added: no pair at that quote on the bot's exchange, blacklisted, or over your plan's pairs-per-bot limit.

Following needs a multi-pair DCA or Combo bot. Grid bots, single-pair bots and Hedge bot legs can't follow a list.

### Changing a list that bots follow

A list that bots follow doesn't change them on every edit. Your edits wait until you save them, so a series of changes updates each bot once:

![An edited list marked Unsaved, with Save changes and Discard in the toolbar](https://content.gainium.io/images/content/help/coin-lists__save-changes.webp)

1. Edit the list as usual. It is marked **Unsaved**, and its bots keep the previous version. The card shows how many bots follow it.
2. Edit as many lists as you need. The toolbar counts them in **Save changes (N)**.
3. Click **Save changes**. About 30 seconds later every bot that follows those lists gets the new pairs. **Discard** drops the unsaved edits.

A list that no bot follows saves immediately, as usual.

When a saved change removes a pair from a bot:

- **Open deals on that pair keep running** and close normally. The bot just doesn't open new deals there.
- New pairs are available for the bot's next deals.

When a saved change adds a coin the bot's exchange doesn't trade at that quote, the bot gets **one** message naming the coin. Later saves don't repeat it for the same coin.

Built-in lists can be followed too: a bot following **Top 20** updates on its own as the ranking changes.

## FAQ

**Does following a list cost anything?**
No. A bot that follows a list costs the same as one with the same pairs set by hand. Your plan's pairs-per-bot limit still applies; coins beyond it are skipped.

**Can a bot follow the blacklist?**
No. The blacklist blocks coins and can't be used as a source of pairs. Likewise, a list that bots follow can't be made the blacklist until they unlink.

**What happens to the bots when I delete a list they follow?**
They stop following it and keep their current pairs.

**Are new exchange listings added automatically?**
Only through the list: when a built-in list gains a coin, bots that follow it get the pair. Coins copied with a plain click are never updated.
