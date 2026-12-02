---
title: 'Top Crypto Gainers Today: Biggest 24h Price Rise'
slug: top-gainers
description: 'The coins with the biggest 24-hour price rise among coins trading $1M or more. Free list with volume, 7-day change and a one-click bot.'
h1: Top crypto gainers
question: Which coins went up the most in the last 24 hours?
updated: '2026-12-02'
related: [top-losers, breakouts, unusual-moves]
view:
  filters:
    - {column: volume24h, op: gte, value: 1000000}
  sort: {column: change24h, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, volumeChange24h, sparkline7d]
faq:
  - q: How are the top gainers chosen?
    a: 'Every coin with at least $1M traded in 24 hours is ranked by its 24-hour price change, highest first. The table shows every coin that passes the volume floor, so the coins below the top rows are there too, down to the ones that fell.'
  - q: Why the $1M volume floor?
    a: 'Without it the list fills with coins that barely trade, where one order moves the price 50%. You cannot enter or exit those at the listed price.'
  - q: How fresh is the list?
    a: 'Prices refresh about hourly. The 24h and 7d changes and volume come from CoinGecko through the coin data sync, about every 5 hours, so the ranking can trail the price column by a few hours.'
  - q: Should I buy the top gainer?
    a: 'This page describes what happened, it does not forecast. A coin at the top of the list has often moved most of its range already. Check the volume change: a rise on falling volume has fewer buyers behind it.'
  - q: Where are the losers?
    a: 'On the top losers list, which is the same query sorted the other way.'
---

This list ranks every coin trading at least $1M in 24 hours by its 24-hour price change, highest first. The top rows are the biggest rises. Traders use it to see which coins led the market, to judge whether the rise is broad or limited to a few names, and to pick candidates for a bot after checking volume and the weekly trend.

## What the list is for

A ranking of price changes is the simplest screen there is, and it answers the most common question: what went up. It is useful in three ways:

- **Context.** If the top 20 rows are all up 15% or more, the market is having a strong day for small coins. If only three rows are above 5%, the rise is narrow.
- **Watching your own coins.** Search the table for a coin you run a bot on and see where it ranks.
- **Candidates.** Coins near the top are where volatility is today. Some bots, such as grids, need that.

It is a record of what happened, not a forecast. The top gainer has already moved.

## How the filter was chosen

There is one filter: **24h volume of $1M or more**. Without it the top rows would be coins that trade a few thousand dollars a day, where one market order lifts price 40%. Those moves are real on paper, but you could not buy or sell near the listed price.

$1M is low enough to keep small and mid-sized coins in the list, because that is where most large daily rises happen. It is high enough to drop coins with almost no trading. If you only trade coins you can enter in size, raise it.

There is no filter on volume change or on price change. The [breakouts list](https://gainium.io/crypto-screener/breakouts) adds both. This list stays wide on purpose, so you can see the whole distribution of rises and falls. The table shows every coin that passes the floor. Scroll down and you reach the coins that fell. The [top losers list](https://gainium.io/crypto-screener/top-losers) is the same filter sorted the other way.

## How to read the columns

| Column | What it tells you here |
| --- | --- |
| 24h change | The ranking value. Price change against 24 hours earlier. |
| 7d change | Whether the 24h rise starts a move or extends one. A +15% day inside a +60% week is a different coin from one inside a +12% week. |
| 24h volume change | Whether more traders joined the rise. Falling volume on a rising price means fewer buyers are doing the lifting. |
| 24h volume | Dollars traded, summed across the markets the coin data covers. Not the volume on one exchange. |
| 7-day sparkline | The path. A flat line with a jump at the end, a steady climb and a V-shaped recovery all produce the same 24h change. |

For this list, show **distance from all-time high** too. A coin up 20% today that is still 85% below its high is recovering from a crash. One up 20% to within 3% of its high is at the top of its history.

## Reading a row: three examples

The numbers below are hypothetical. They show the method, not real coins.

**Example 1: a rise with support.** Say a row shows +17% in 24h, +19% over 7 days, volume up 180%, and $35M traded. The sparkline is flat, then rises at the end. Almost all of the week's gain came today, on almost three times the previous day's volume. This row would also qualify for the breakouts list. Check the chart on your bot's timeframe before you act.

**Example 2: a rise on fading volume.** Say a row shows +13% in 24h, +55% over 7 days, and volume down 20%. The coin is in the top rows for the fourth day, but fewer coins changed hands today than yesterday. Rises like this often stall. A bot entering here buys late in the move.

**Example 3: a bounce after a fall.** Say a row shows +21% in 24h and −18% over 7 days, with distance from all-time high at −88%. The coin fell hard during the week and bounced. On days after a market-wide drop, the top gainers are often the coins that fell furthest. A bounce is not a trend change. The 7d column and the sparkline show it.

## When the list misleads

**Bounces look like strength.** After a broad sell-off, the top rows fill with coins that fell most and recovered part of it. Read the 7d change before you read the 24h change.

**Low floor, thin books.** $1M of aggregated volume can be spread over many venues. On the exchange you use, a $5,000 order may move the price 1% or more. The exchanges column shows where Gainium can trade the coin. It does not show depth.

**News and listings.** A coin listed on a new venue, a token swap or an announcement can put a coin at the top for a day. The rise is real. Whether it lasts is a separate question.

**Redenominated or migrated tokens.** A token that changed its unit or moved to a new contract can show a jump in the data that is not a market move. A large rise with no volume change behind it is a reason to check.

**Data lag.** The 24h and 7d changes and volume come from CoinGecko through the coin data sync, about every 5 hours. Prices refresh about hourly. The order of the rows can be a few hours behind the price column. A coin that rose and fell back inside that gap may never appear near the top.

## How to change the filters in the table

The table keeps its state in the URL, so a version you build can be bookmarked or shared. CSV export saves the rows.

- **Raise the minimum on 24h volume** to $10M or $50M. The top rows then hold coins you can trade without moving the price.
- **Add a minimum on 24h volume change**, such as +30%, to keep rises with more trading behind them.
- **Add a maximum on 7d change**, such as +25%, to drop coins that are days into a run.
- **Add a minimum on 7d change** of 0% to drop bounces inside a falling week.
- **Add a maximum on market cap rank** of 100 to see how large coins did, separately from small ones. The [altcoin movers list](https://gainium.io/crypto-screener/altcoin-movers) ranks mid-cap coins by 7-day change.
- **Sort by 7d change or 30d change** to see longer leaders instead of a one-day ranking.
- **Show the volatility 7d column.** A +10% day is ordinary for a coin with 12% weekly volatility and rare for one at 3%.

The [altcoin season index](https://gainium.io/market/altcoin-season) and the [Fear and Greed Index](https://gainium.io/market/fear-and-greed) give the market context for the day's rises.

## Using top gainers with a Gainium bot

The list tells you where the movement is. The bot's settings decide whether you trade it.

**Start from a row.** "Start a bot" opens tested bot setups for that coin. "Open in the screener" opens the coin in the Gainium app's screener. Run any setup in [paper trading](https://gainium.io/help/paper-trading-forward-testing) and [backtest it](https://gainium.io/help/backtesting-trading-bots) on the coin's history before you fund it.

**Match the bot to the row.**

- A coin that rose hard and now ranges fits a grid bot. Set the range from the new high and low, and see [grid on spot vs futures](https://gainium.io/help/grid-spot-vs-futures) for the choice of market.
- A coin that keeps rising with rising volume fits a DCA bot that buys pullbacks. An [RSI](https://gainium.io/indicators/rsi) start condition, such as RSI under 40 on 1h, waits for a dip instead of buying the high. A condition on [moving averages](https://gainium.io/indicators/moving-averages), such as price above the 50 EMA, keeps the bot out once the trend breaks.
- The [Price Change indicator](https://gainium.io/indicators/price-change-indicator) can be a start condition too, so a bot reacts to a percentage move on its own timeframe rather than the 24-hour window.

**Protect the gain.** A [trailing stop loss](https://gainium.io/help/trailing-stop-loss) moves the stop up as price rises, at a fixed percentage from the best price. On a coin that just rose 20%, that matters more than the entry.

**Watch a few coins automatically.** An [automation](https://gainium.io/help/automations) with a Screener condition, such as price change 24h at least 10 and volume at least $1M, can notify you or start a bot you set up for that coin when it matches. "At least N coins match" can tell you when rises are spreading across many coins. Screener results in automations refresh every 5 minutes, but the change fields underneath follow the 5-hour sync. The free [Chrome extension](https://gainium.io/help/screener-extension) notifies you when a new coin meets a saved filter.

**When it fails:** a bot started on the top gainer buys after the move. If the rise reverses the next day, which is common for coins near the volume floor, the first deal opens near the high. Wait for a pullback condition, or skip coins with a 7d change already above +40%.
