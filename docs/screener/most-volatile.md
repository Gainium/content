---
title: 'Most Volatile Crypto: Coins With the Widest 7-Day Swings'
slug: most-volatile
description: 'Coins with 7-day volatility of 15% or more, still moving today and trading $10M a day. Free, filterable list of volatile coins for grid and DCA bots.'
h1: Most volatile crypto
question: Which coins are the most volatile?
updated: '2026-12-02'
related: [scalping, breakouts, unusual-moves]
view:
  filters:
    - {column: volatility7d, op: gte, value: 15}
    - {column: volatility1d, op: gte, value: 3}
    - {column: volume24h, op: gte, value: 10000000}
  sort: {column: volatility7d, desc: true}
  columns: [symbol, price, change24h, change7d, volume24h, volatility1d, volatility7d, sparkline7d]
faq:
  - q: How is volatility measured on this list?
    a: 'From the hourly prices in each coin''s 7-day price history. Every hourly price change is taken in percent, squared and added up over the window, and the square root of the sum is the volatility. The 1-day value uses the last 24 hours, the 7-day value the last 7 days.'
  - q: Why is 7-day volatility higher than 1-day volatility?
    a: 'Because the 7-day value adds up seven times as many hourly moves. A coin that moves the same way every day shows a 7-day value about 2.6 times its 1-day value. Compare 7d with 7d and 1d with 1d.'
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume and volatility come from the coin data sync, about every 5 hours. The list suits picking coins for a bot, not timing a single trade.'
  - q: Are the most volatile coins the best ones for a grid bot?
    a: 'Not by default. A grid needs price to swing and come back. A coin at the top of this list may have swung inside a range, or it may have trended hard in one direction. The 7d change and the sparkline tell the two apart.'
  - q: Why does a stablecoin sometimes appear near the top?
    a: 'A stablecoin that loses its peg moves far more than it normally does, so its volatility jumps. A row like that is a warning about the stablecoin, not a trading range.'
---

This list shows coins with 7-day volatility of 15% or more that moved at least 3% in the last 24 hours and trade at least $10M a day, ranked by 7-day volatility, highest first. The top row is the coin whose hourly price moved the most over the last week. Traders use it to find coins with enough movement for a grid bot or a short-timeframe DCA bot, and to see which coins to size carefully.

## What the list is for

Volatility tells you how much a coin moves, not which way. A grid bot needs movement to earn anything. A DCA bot needs to survive the swings it buys into.

For the market as a whole, the [volatility page](https://gainium.io/market/volatility) shows whether Bitcoin's volatility is high or low against its own history. That page tells you the regime. This list tells you which coins move most within it.

It is not a buy list: a coin can top it by falling 40%.

## How volatility is measured

The screener takes the hourly prices from each coin's 7-day price history. For each hour it computes the price change in percent. It squares those changes, adds them up over the window, and takes the square root. The result is in percent.

- **Volatility 7d** covers the last 7 days. It is the ranking value.
- **Volatility 1d** covers the last 24 hours. It shows whether the coin is still moving.
- **Volatility 3d** covers 3 days and is hidden by default.

Because the windows add up different numbers of hours, the values are not on the same scale. A coin that moves the same way every day shows a 7-day value about 2.6 times its 1-day value. Compare 7d with 7d across coins, and use 1d against 7d only as a ratio.

Volatility counts every hourly move, up or down. A coin that zigzags all week scores high even if it ends flat.

## How the filters were chosen

**7-day volatility of 15% or more.** This is what makes a coin volatile for this list. The top 50 coins mostly sit between 7% and 10% in a normal week, and stablecoins near zero. At 15%, a coin is moving two to three times as much as a typical large cap. That is enough swing for a grid to fill levels in both directions. On a normal day about 40 coins with real volume clear it.

**1-day volatility of 3% or more.** This drops coins whose movement is over. A coin that swung hard early in the week and went flat keeps a high 7-day value for days. At 3% over 24 hours, the coin is still moving today.

**24h volume of $10M or more.** Thin coins swing because a few orders move them. A coin trading $300K a day can jump 15% on one market order and fall back the next hour. That scores as high volatility, but a bot cannot trade it at the quoted prices. At $10M a day, the swings need real money behind them.

**Sorted by 7-day volatility, highest first.** Seven days smooths out a single news hour. A coin that spiked once and went quiet drops down the list. A coin that kept moving all week stays near the top.

## How to read the columns

| Column | What it tells you here |
| --- | --- |
| Volatility 7d | The ranking value. How much the coin's hourly price moved over the week. |
| Volatility 1d | The same measure over the last 24 hours. Well below 7d means the coin has calmed down. Above 7d divided by 2.6 means the last day was busier than the week. |
| 24h change | Where price went over the last day. Next to high 1d volatility, a small change means the swing came back. |
| 7d change | Whether the week's movement was a range or a trend. |
| 24h volume | Dollar volume summed across the markets the coin data covers, not one exchange. |
| 7-day sparkline | The shape of the week. A zigzag and a straight line can score the same volatility from very different moves. |

Two hidden columns are worth showing here: **market cap rank**, to see how large the coin is, and **exchanges**, to see where Gainium can trade it.

## Reading a row: three examples

The numbers below are made up to show the method.

**Example 1: a wide range.** Say a row shows 7d volatility of 22%, 1d volatility of 8%, 7d change of +1% and a sparkline that goes up and down several times. The coin moved a lot and ended the week near its start. This is the row a grid bot is built for. Each swing crosses grid levels in both directions.

**Example 2: a trend.** Say a row shows 7d volatility of 24%, 7d change of +45% and a sparkline that climbs most of the week. The volatility matches example 1, but almost all of it went one way. A grid set across last week's range would have sold its coins early and then sat above its top.

**Example 3: a coin that is going quiet.** Say a row shows 7d volatility of 20% and 1d volatility of 3.5%, just above the floor. Most of the movement was earlier in the week. A bot set for last week's swings may wait a long time for fills, and the coin may drop off the list at the next update.

## When the list misleads

**One big candle.** Volatility squares each hourly change, so one large hour counts for a lot. A coin that jumped 30% in one hour and barely moved after can rank above a coin that swung steadily all week. Check the sparkline. A single spike with a flat line around it is not a range.

**Stablecoin depegs.** Stablecoins normally never pass the volatility filters. A stablecoin that loses its peg can rise to the top in a day. That row describes a broken peg, not a trading opportunity.

**New listings.** A coin listed a few days ago swings hard while the market finds a price, then often settles.

**Aggregated volume.** The $10M floor is summed across many markets. Your exchange may carry a small share of it.

**Data lag.** Volume and volatility update about every 5 hours, prices about hourly. A coin that started moving an hour ago may not have climbed the list yet.

**Backward-looking.** Volatility measures movement that already happened, and news-driven swings fade.

## How to change the filters in the table

Open **Filters** above the table to change any threshold. The panel covers every filterable field, shown as a column or not, and min and max inputs accept values such as $10M or 5%. **Reset** returns to this preset. The URL keeps your version, so you can bookmark or share it.

- **Set a volatility range.** Lower the 7d minimum to 10% for a longer list, or add a maximum, such as 30%, to drop the most extreme coins. Volatility 1d and 3d take ranges the same way.
- **Raise the volatility 1d minimum** to 5% to keep only coins moving hard today.
- **Raise the 24h volume floor** to $50M or $100M if you trade larger orders.
- **Add a maximum on market cap rank**, such as 200, to drop small coins and new listings.
- **Pick exchanges.** The exchanges filter separates spot, perpetual and inverse markets per venue. Keep only the venue your bot trades on.
- **Add an indicator filter.** RSI, Bollinger %B, the Volume Oscillator and the MA ratio are available on the 1h and 4h timeframes. RSI 4H between 40 and 60, for example, keeps volatile coins that are not stretched to either side, which suits a range grid.

The [screener guide](https://gainium.io/help/master-the-screener-for-volatility-volume-and-breakout-trading) covers the rest of the table.

## Using a volatile coin with a Gainium bot

Each row has two actions. **Open in the screener** opens the coin in the Gainium app's screener. **Start a bot** opens tested bot setups for that coin. Run a setup in [paper trading](https://gainium.io/help/paper-trading-forward-testing) first and [backtest it](https://gainium.io/help/backtesting-trading-bots) on the coin's recent history.

**Grid bots.** A grid bot places buy and sell orders at fixed steps across a price range. It earns on every step price crosses back and forth, so it wants rows like example 1. Set the range wide enough to hold the week's swing and the [grid step](https://gainium.io/help/grid-step) wide enough to clear fees on each round trip. On coins with large swings, a geometric grid keeps steps proportional to price; [arithmetic vs geometric grids](https://gainium.io/help/arithmetic-and-geometric-grid-types) explains the difference. Read [out of range](https://gainium.io/help/what-happens-when-the-price-is-out-of-range) before you start: a trend that leaves the range stops the grid from trading. On futures, the [spot vs futures grid guide](https://gainium.io/help/grid-spot-vs-futures) covers leverage against a wide range.

**DCA bots.** A DCA bot buys a base order and then safety orders as price falls. On a volatile coin, the ladder fills fast. Space safety orders for the moves you see in the volatility columns: a ladder that ends 10% below entry runs out on a coin that swings 20% in a week. The [DCA bot walkthrough](https://gainium.io/help/dca-bot-set-up-walkthrough) covers the settings. An [RSI](https://gainium.io/indicators/rsi) start condition delays the first buy until selling slows, and [ATR](https://gainium.io/indicators/atr) helps size the take profit to the coin's normal bar. [Bollinger Band width](https://gainium.io/indicators/bbw) shows when a range is tightening.

**Automate the check.** An [automation](https://gainium.io/help/automations) can watch a screener condition for one coin, such as volatility 1d above 3%, and start or stop a bot when it holds or stops holding. That pauses a grid when its coin goes quiet. The free [Chrome extension](https://gainium.io/help/screener-extension) can notify you when a new coin meets a saved filter.

For liquid coins moving within the day, use the [scalping list](https://gainium.io/crypto-screener/scalping). For one-way moves, use [breakouts](https://gainium.io/crypto-screener/breakouts); for moves unusual for the coin, [unusual moves](https://gainium.io/crypto-screener/unusual-moves).

**When it fails:** a grid on a top-of-list coin that starts trending sells everything on the way up, or fills every buy on the way down, and stops trading until price returns to its range.
