---
title: 'Bybit Crypto Screener: Most Volatile Coins on Bybit'
slug: bybit
description: 'Coins that trade on Bybit, sorted by 7-day volatility, with $10M or more traded in 24 hours. Free Bybit screener with a bot one click away.'
h1: Bybit crypto screener
question: Which coins on Bybit swing the most?
updated: '2026-12-02'
related: [binance, okx, bitget]
view:
  filters:
    - {column: exchanges, op: in, value: [bybit, bybitLinear, bybitInverse]}
    - {column: volume24h, op: gte, value: 10000000}
  sort: {column: volatility7d, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, volatility7d, sparkline7d]
faq:
  - q: Which coins are on the Bybit screener?
    a: 'Every coin with at least one Bybit market that Gainium trades (spot, USDT perpetuals or inverse contracts) and at least $10M traded in 24 hours across all venues, sorted by 7-day volatility. The table shows every coin that passes, not a fixed top few.'
  - q: Is the volume Bybit volume?
    a: No. The volume is the coin's 24-hour volume across the markets the coin data covers. Check the market on Bybit itself before you size a bot.
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume, volatility and the 24h and 7d changes come from CoinGecko through the coin data sync, about every 5 hours.'
  - q: Can I short these coins with a bot?
    a: 'Yes, on coins with a futures market on Bybit. Gainium runs DCA, grid and combo bots long or short on Bybit futures.'
  - q: Why sort by volatility?
    a: 'Grid and DCA bots fill orders when price swings back and forth. A coin with a wide 7-day range gives them more fills than a flat one, and more risk of a breakout through the range.'
---

This list shows every coin with a Bybit market that Gainium trades and at least $10M of 24-hour volume across all venues, sorted by 7-day volatility. The Bybit markets are spot (`bybit`), USDT perpetuals (`bybitLinear`) and inverse contracts (`bybitInverse`). Traders use it to find coins on Bybit that swing widely, often to trade them on futures, long or short.

## A futures-first list

Bybit lists many coins as perpetuals before it lists them on spot, and some never get a spot pair at all. This list counts any of the three markets. So a large share of the rows can be coins you can only trade on Bybit as a contract.

That shapes what you can do with each row. A coin with only a USDT perpetual on Bybit cannot run a spot grid there. Any bot on it is a futures bot, with leverage, funding and a liquidation price to watch. If you want spot only, change the filter (see "Adapting the table" below) before you shortlist anything.

It also cuts the other way. A Bybit perpetual lets you run a short or a long-and-short setup on a coin that has no spot market on Bybit. For a volatile coin in a downtrend, a short DCA bot is an option you would not have on a spot-only venue.

## How the filters were chosen

**Venue: any Bybit market.** The exchanges filter matches `bybit`, `bybitLinear` or `bybitInverse`. Inverse contracts are margined in the coin itself rather than in USDT.

**Volume: at least $10M in 24 hours.** The floor removes coins too thin to fill a series of bot orders cleanly. The number is the coin's total across the markets the coin data covers, not Bybit's share. A perpetual-only coin can pass on volume that mostly trades somewhere else.

**Sort: 7-day volatility, high to low.** Seven days is long enough that a single wick does not put a coin at the top.

## Columns that matter on this list

- **Volatility 7d**: the width of the 7-day range as a percent of price. At 25%, a 10x position would see its margin swing by more than twice its size across that range. On futures, this number tells you how high a leverage setting the coin can take before its normal range reaches liquidation.
- **7d change** beside it separates a range (wide volatility, small net change) from a trend (wide volatility, large net change).
- **24h change**: whether the move is recent.
- **Sparkline**: the shape of the seven days at a glance.

Show **perp venues** as an extra column. It counts how many futures venues list the coin. A coin listed as a perpetual on Bybit and almost nowhere else is more exposed to one venue's order book and funding. Show **exchanges** too: if the list holds `bybitLinear` but not `bybit`, the coin is perpetual-only on Bybit.

## Reading a row: three hypothetical cases

**A wide range on a perpetual.** Say a row shows 7d volatility of 28%, 7d change of -2%, and the exchanges column lists `bybitLinear` only. Price swung across a wide band and finished near its start. A futures grid fits the shape. At 28% range width, 10x leverage would put the liquidation price inside the range, so a grid there needs low leverage or a narrower range. The [spot vs futures grid guide](https://gainium.io/help/grid-spot-vs-futures) explains how the futures version holds a position.

**A falling trend.** Say a row shows 7d volatility of 22% and 7d change of -19%, and the coin has a Bybit perpetual. Most of the range was down. A short DCA bot, which adds to the short as price rises and takes profit as it falls, matches the direction. The [reverse direction guide](https://gainium.io/help/reverse-futures-bot-direction) covers switching a futures bot between long and short.

**A spot coin with thin Bybit trading.** Say a row shows $11M of 24-hour volume and the exchanges column lists `bybit` only. The coin barely clears the floor in total, and Bybit's spot pair may carry only part of that. Check the Bybit order book before you size a bot on it.

## When the list misleads

**Funding is not in the table.** A perpetual's funding rate can be high on a volatile coin, and it is charged to whichever side is crowded. A short bot on a coin with strongly negative funding pays it at each funding interval. Check the [funding rates page](https://gainium.io/market/funding-rates) before a long-running futures bot.

**New perpetual listings.** A coin that just got a Bybit perpetual can show extreme 7-day volatility from its first days of trading. If the sparkline starts with a single vertical move, the number does not describe a range yet.

**Aggregated volume.** The 24h volume column sums venues. A coin that passes the $10M floor on volume from other exchanges can still have a shallow Bybit book.

**The 5-hour sync.** Volatility, volume and changes come from CoinGecko through the coin data sync, about every 5 hours. Prices refresh about hourly. A coin's latest breakout may not show in its rank yet.

## Adapting the table

Your filters and sort stay in the page URL, so a changed view can be bookmarked or shared.

- **Spot only.** Keep only `bybit` in the exchanges filter. Every row then supports a spot grid or spot DCA bot.
- **Perpetuals only.** Keep only `bybitLinear`. You get the coins you can short with a USDT-margined contract.
- **Raise the minimum on 24h volume** to $50M to drop coins whose Bybit book is likely thin.
- **Add a maximum on volatility 7d**, say 40%, if you run leveraged futures bots and want to exclude coins whose range alone could reach a liquidation price.
- **Sort by 24h change** to see which of these coins is moving most in the latest day.

## Running a bot on a coin from this list

**Start a bot** on a row opens that coin's tested bot setups. Pick Bybit as the exchange, and pick spot or futures to match the markets in the exchanges column.

Connecting Bybit uses a system-generated API key. Choose "Connect to Third-Party Applications" and select Gainium from the list. Keys made this way already include Gainium's IP whitelist. Set the permissions to Read-Write with Unified Trading. Bybit also lets you create keys on a subaccount, which keeps a bot's funds apart from your main balance. The [Bybit connection guide](https://gainium.io/help/connect-to-bybit) walks through it. Gainium never asks for withdrawal rights.

For coins with a perpetual, a [hedge bot](https://gainium.io/help/hedge-bots) runs a long and a short side on the same coin. On a coin that ranges widely, each side can take profit on its own swings.

Test the setup before you fund it. Gainium paper trading supports Bybit spot and futures, with leverage and liquidation simulated; see [paper trading](https://gainium.io/help/paper-trading-forward-testing). [Backtesting](https://gainium.io/help/backtesting-trading-bots) runs the settings on the coin's past candles.

To react to the list automatically, use an [automation](https://gainium.io/help/automations) with a Screener condition. For example: 7-day volatility above 20% and 24h volume of at least $10M, in "at least N coins match" mode, sends you a Telegram message when the market widens. Automation screener results refresh every 5 minutes, on top of the 5-hour coin data sync.

The [open interest page](https://gainium.io/market/open-interest) shows how much leverage sits in the market as a whole. The [Bybit trading bot page](https://gainium.io/bybit) covers the bot types Gainium runs on Bybit. For a venue with broader spot listings, compare with the [Binance list](https://gainium.io/crypto-screener/binance).
