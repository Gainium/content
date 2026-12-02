---
title: 'Binance Crypto Screener: Most Volatile Coins on Binance'
slug: binance
description: 'Coins that trade on Binance, sorted by 7-day volatility, with $10M or more traded in 24 hours. Free Binance screener with a bot one click away.'
h1: Binance crypto screener
question: Which coins on Binance swing the most?
updated: '2026-12-02'
related: [bybit, okx, bitget]
view:
  filters:
    - {column: exchanges, op: in, value: [binance, binanceUsdm, binanceCoinm]}
    - {column: volume24h, op: gte, value: 10000000}
  sort: {column: volatility7d, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, volatility7d, sparkline7d]
faq:
  - q: Which coins are on the Binance screener?
    a: 'Every coin with at least one Binance market that Gainium trades (spot, USDⓈ-M perpetuals or COIN-M futures) and at least $10M traded in 24 hours across all venues, sorted by 7-day volatility. The table shows every coin that passes, not a fixed top few.'
  - q: Is the volume Binance volume?
    a: No. The volume is the coin's 24-hour volume across the markets the coin data covers. Check the market on Binance itself before you size a bot.
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume, volatility and the 24h and 7d changes come from CoinGecko through the coin data sync, about every 5 hours.'
  - q: Can I short these coins with a bot?
    a: 'Yes, on coins with a futures market on Binance. Gainium runs DCA, grid and combo bots long or short on Binance futures.'
  - q: Why sort by volatility?
    a: 'Grid and DCA bots fill orders when price swings back and forth. A coin with a wide 7-day range gives them more fills than a flat one, and more risk of a breakout through the range.'
---

This list shows every coin with a Binance market that Gainium trades, at least $10M of 24-hour volume across all venues, sorted by 7-day volatility from widest to narrowest. A market counts if it is Binance spot (`binance`), a USDⓈ-M perpetual (`binanceUsdm`) or a COIN-M future (`binanceCoinm`). Traders use it to shortlist coins on Binance that swing enough to keep a grid or DCA bot filling orders.

## Why a Binance-only list looks like the all-venue list

Binance lists more coins than most venues. Most coins that clear $10M of daily volume have some Binance market, so this table overlaps heavily with the main [crypto screener](https://gainium.io/crypto-screener) once you apply the same volume floor. The Binance filter does its work at the edges. It drops coins that trade only on smaller venues, and coins that list elsewhere before Binance picks them up.

That has a practical consequence. On this page the Binance filter is rarely the filter that limits you. The volume floor and the sort do most of the narrowing, so those are the settings you adjust first.

## How the filters were chosen

**Venue: any of the three Binance markets.** The filter matches a coin if its exchanges list holds `binance`, `binanceUsdm` or `binanceCoinm`. A coin with a USDⓈ-M perpetual but no spot pair passes. A bot on it runs as a futures bot, with leverage and liquidation to manage.

**Volume: $10M or more in 24 hours.** This floor removes coins too thin to fill a ladder of orders without moving the price. The figure is summed across the markets the coin data covers. It is not the volume on Binance alone. A coin can clear $10M in total and still trade a small slice of that on its Binance pair.

**Sort: 7-day volatility, descending.** Volatility over seven days smooths out one-candle spikes. A coin needs to keep moving for several days to reach the top.

## How to read the columns

- **Volatility 7d** is the width of the coin's 7-day range as a percentage of price. A coin at 20% moved through a band about a fifth of its price.
- **7d change** is where price ended relative to where it started. Read it beside volatility. High volatility with a flat 7d change means price went up and came back: a range. High volatility with a large 7d change means price mostly went one way: a trend.
- **24h change** tells you whether the swing is still going on or has calmed.
- **24h volume** is the all-venue total described above.
- **Sparkline** draws the seven days. A saw-tooth shape is a range. A staircase is a trend.

Two columns are hidden by default and useful here. Show **perp venues** to see how many futures venues list the coin; a count of zero means you can only trade it long on spot. Show **volatility 1d** to see whether the swing is fading: a 1d value far below the 7d value means the wide range came from earlier in the week.

## Reading a row: three hypothetical cases

**A range.** Say a row shows 7d volatility of 24%, 7d change of +1.5%, 24h change of -0.8%, and a saw-tooth sparkline. Price crossed a wide band and ended near its start. That is the shape a grid bot fills on. Set the grid range from the low and high of those seven days, not from today's price alone. The [grid step guide](https://gainium.io/help/grid-step) covers how many levels a range that wide can hold.

**A trend.** Say a row shows 7d volatility of 30% and 7d change of +27%. Almost all of the range was one direction. A grid set around that range would sell its coins early and sit idle above the top. A long DCA bot with a trend condition fits better. You could also skip the coin until the 7d change flattens.

**A volume mismatch.** Say a row shows $14M of 24-hour volume and 40% volatility, and the coin trades on Binance only as a COIN-M future. The volume may come mostly from other venues. Open the Binance market before you trade it and check its own volume and order book depth.

## When the list misleads

**New Binance listings.** A coin listed in the last few days has a short, jumpy price history. Its 7-day volatility can be extreme because the price is still finding a level. Check the sparkline. If it starts mid-chart or begins with one vertical move, the coin is too new for the number to describe a range.

**Stablecoins.** They sit at the bottom of the sort, not the top, so they rarely matter here. They can appear if you reverse the sort to find quiet coins.

**Data lag.** Volatility, volume and the change fields come from CoinGecko through the coin data sync, about every 5 hours. Prices refresh about hourly. A coin that broke out after the last sync will not rank on that move until the next one.

**Events.** Token unlocks, new futures listings and exchange campaigns can widen a coin's range for a few days. The table shows the size of the move, not its cause.

## Adapting the table

The page keeps your filters and sort in the URL, so you can bookmark or share a version.

- **Spot only.** Remove `binanceUsdm` and `binanceCoinm` from the exchanges filter. You get coins you can buy outright, which is what a long spot grid needs.
- **Perpetuals only.** Keep only `binanceUsdm`. Every row is then a coin you can short on Binance with a USDⓈ-M contract.
- **Raise the minimum on 24h volume** to $50M or $100M. The list shortens to coins whose Binance pair is more likely to carry real depth.
- **Sort by volatility 1d** instead of 7d to see what is swinging in the most recent day.
- **Show distance from ATH** and set a maximum of -50% to find coins far below their peak, which some DCA traders prefer for long-only bots.

## Running a bot on a coin from this list

Each row has **Start a bot**, which opens that coin's tested bot setups, and an option to open the coin in Gainium's own screener.

Before the first bot, connect Binance. Binance requires ED25519 keys for spot trading, created as a "Self-generated" API key. The [Binance connection guide](https://gainium.io/help/connect-to-binance) covers the key pair, the IP whitelist and the trading permissions. Gainium never asks for withdrawal rights.

The same guide describes Binance's optional symbol whitelist. It restricts the key to pairs you name. If you trade a fixed set of coins from this list, whitelisting them limits what a stolen key could trade.

A few Binance specifics change bot settings:

- The minimum order on Binance is 10 USDT. A grid on a 30%-volatile coin with many levels needs enough capital for every level to clear that minimum.
- If you pay fees in BNB, Binance takes the fee from BNB rather than from the coin. The Ignore Exchange Fees setting lets the bot sell the full position when it closes.
- Volatile coins leave a grid's range more often. Read [what happens when the price is out of range](https://gainium.io/help/what-happens-when-the-price-is-out-of-range) before you pick the range width.

Test on paper first. Gainium paper trading supports Binance spot and futures with real prices; see [paper trading](https://gainium.io/help/paper-trading-forward-testing). You can also [backtest](https://gainium.io/help/backtesting-trading-bots) the setup on the coin's own history.

To act on this list without checking it by hand, build an [automation](https://gainium.io/help/automations) with a Screener condition. For example: volume of $10M or more and 7-day volatility above 15%, on a coin you name. When it matches, the automation can start a grid bot or send a Telegram message. Automation screener results refresh every 5 minutes. The underlying coin data still updates on the 5-hour sync.

For the market around these coins, the [volatility page](https://gainium.io/market/volatility) shows whether the whole market is wide or quiet. The [Binance trading bot page](https://gainium.io/binance) lists the bot types Gainium runs there. To compare venues, the [Bybit](https://gainium.io/crypto-screener/bybit) and [OKX](https://gainium.io/crypto-screener/okx) lists use the same filters.
