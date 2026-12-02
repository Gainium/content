---
title: 'Crypto Breakout Scanner: Price and Volume Up Together'
slug: breakouts
description: 'Coins up 5% or more in 24 hours while volume rose at least 50%, with $5M or more traded. Free, filterable list.'
h1: Crypto breakouts
question: Which coins are breaking out with volume behind the move?
updated: '2026-12-02'
related: [volume-spikes, unusual-moves, top-gainers]
view:
  filters:
    - {column: change24h, op: gte, value: 5}
    - {column: volumeChange24h, op: gte, value: 50}
    - {column: volume24h, op: gte, value: 5000000}
  sort: {column: change24h, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, volumeChange24h, sparkline7d]
faq:
  - q: What is a breakout on this list?
    a: 'A coin whose price rose 5% or more in 24 hours while its 24-hour volume rose 50% or more, with at least $5M traded in 24 hours. All three conditions must hold. The list is sorted by the 24-hour price change.'
  - q: Is this a chart-pattern breakout scanner?
    a: 'No. It does not draw resistance lines or ranges. It finds price and volume rising together, which is the part of a breakout you can measure across every coin at once. Check the chart of a coin before you trade it.'
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume and the 24h and 7d changes come from CoinGecko through the coin data sync, about every 5 hours, so a breakout can reach the table a few hours after it started.'
  - q: Why is the list short or empty some days?
    a: 'On a quiet or falling day few coins rise 5% with more volume. An empty list is a fact about that day, not an error. Lower the price or volume change minimum in the table to see the coins that came closest.'
  - q: How do I trade a breakout with a bot?
    a: 'A common approach is a DCA bot with an indicator start condition that confirms the move on your own timeframe, and a fixed take profit. Click Start a bot on a row to see tested setups for that coin, and run them in paper trading first.'
---

This list shows coins whose price rose 5% or more in 24 hours while their 24-hour volume rose at least 50% against the previous 24 hours, among coins trading $5M or more. It is sorted by the 24-hour price change, largest first. Traders use it to find moves that have more participation behind them than a normal day, then confirm the breakout on the chart before a bot enters.

## What the list is for

A breakout in chart terms is price leaving a range. A screener cannot see your range lines, but it can check the two things a breakout usually needs: price moving up, and more trading than before. A rise on falling volume has fewer buyers behind it. A rise on rising volume has more.

The list helps you narrow about a thousand coins to the few where both happened, so you open a handful of charts instead of scrolling through all of them. It does not tell you whether the move continues.

## How the three filters were chosen

**24h change of +5% or more.** This removes ordinary daily noise. Large coins often move a few percent in a day without any news. At 5% the move is bigger than usual for most coins, but not so big that only extreme moves remain.

**24h volume change of +50% or more.** Volume has to be at least one and a half times the previous 24 hours. This removes rises on quiet trading, where a few orders lift a thin book.

**24h volume of $5M or more.** A 50% rise from $200,000 to $300,000 is not participation. The $5M floor keeps the volume condition meaningful and removes most coins you could not exit at the listed price.

All three must hold, so the list is often short. On a falling market it can be empty.

## How to read the columns

| Column | What it tells you here |
| --- | --- |
| 24h change | The ranking value and the size of the move. |
| 24h volume change | How much more trading stands behind the move. +60% and +600% are different breakouts. |
| 24h volume | Total dollars traded, summed across the markets the coin data covers, not on one exchange. |
| 7d change | Whether this is day one of a move or one more day in a run. |
| 7-day sparkline | Where the move started from. A flat line that turns up is a range being left. A rising line is a trend extending. |

For this list, also show **distance from all-time high**. A coin breaking out 80% below its high has a lot of old sellers above it. One breaking out 5% below its high has few.

## Reading a row: three examples

The numbers below are hypothetical and only show the method.

**Example 1: a range being left.** Say a row shows +9% in 24h, volume up 210%, $22M traded, and +7% over 7 days. The sparkline is flat for six days, then rises. Most of the week's gain came in one day, on about three times the previous day's volume. This is the shape the list is built to find. Open the chart and check that price closed above the range it left, on your bot's timeframe.

**Example 2: a run extending.** Say a row shows +12% in 24h, volume up 55%, and +48% over 7 days. The sparkline climbs all week. The coin passes the filters, but it is the fifth up day, and volume grew only just enough to qualify. A pullback is more likely to hit soon after entry. A DCA bot with safety orders handles that better than one market buy.

**Example 3: a big move on a small coin.** Say a row shows +31% in 24h, volume up 900%, and $6M traded. The coin sits close to the volume floor, and the volume jump is large because the previous day was thin. Show the market cap rank column. If the coin ranks outside the top 500, the move can reverse as fast as it came. Check the coin on the [unusual moves list](https://gainium.io/crypto-screener/unusual-moves), which uses a stricter volume condition.

## When the list misleads

**24-hour windows are not candles.** The 24h change compares price now with price 24 hours ago. A coin can rise 6% in that window and still sit below the resistance you drew on a 4h chart. The list finds candidates. The chart decides.

**Thin previous day.** A volume change of +400% may say more about how quiet the previous 24 hours were than about today. Compare the dollar volume with what the coin normally trades.

**Aggregated volume.** The $5M can be spread across many venues. On the exchange you trade, the book may be much thinner.

**News and listings.** A new listing on a large exchange, a partnership post or an exchange campaign produces exactly this row: price up, volume up. Many such moves fade within days.

**Data lag.** Volume and change fields come from the coin data sync, about every 5 hours. Prices refresh about hourly. By the time a breakout appears, the first leg may be over. Read the price column against the 24h change: if price has fallen since the change was computed, part of the move is already gone.

**Many 24-hour breakouts give the move back.** That is the main way this list fails. A breakout that does not hold on the next few candles is the normal case, not the exception.

## How to change the filters in the table

Change any threshold in the table. The URL keeps your version, so you can bookmark it or send it to someone. CSV export saves the rows.

- **Raise the 24h volume change minimum to 100%** for fewer, stronger rows where volume at least doubled.
- **Raise the minimum on 24h volume to $20M** to keep breakouts you can trade in size.
- **Add a maximum on 7d change**, such as +20%, to drop coins already deep into a run and keep moves that start from a base.
- **Add a maximum on market cap rank** of 200 or 300 to drop small coins that reverse fast.
- **Lower the 24h change minimum to 3%** on a quiet market to see early movers, accepting more noise.
- **Sort by 24h volume change** to see where participation grew most rather than where price moved most.
- **Show volatility 7d.** A 6% day on a coin whose 7-day volatility is 2% is a larger event than the same day on a coin at 10%.

The [market volatility page](https://gainium.io/market/volatility) helps you set the price threshold. On a calm market, 5% is a big move. On a wild one, it is noise.

## Using breakouts with a Gainium bot

Use the list to pick the coin, and let the bot's conditions decide the entry.

**Start from a row.** "Start a bot" opens tested bot setups for that coin. "Open in the screener" opens the coin in the Gainium app's screener. Run a setup in [paper trading](https://gainium.io/help/paper-trading-forward-testing) and [backtest it](https://gainium.io/help/backtesting-trading-bots) before you put money on it.

**Confirm the breakout with a start condition.** A DCA bot can wait for an indicator condition on your timeframe. Options that fit a breakout:

- [Supertrend](https://gainium.io/indicators/supertrend) turning up, which needs price to move by a multiple of [ATR](https://gainium.io/indicators/atr) before it flips.
- Price closing above the upper [Keltner Channel](https://gainium.io/indicators/keltner-channel).
- [ADX](https://gainium.io/indicators/adx) rising above 20 to 25, to require a trend rather than a single spike.
- The [Volume Oscillator](https://gainium.io/indicators/volume-oscillator) above zero, so the bot sees the volume on its own candles, not only in the 24-hour total.

**Limit the chase.** [Price filters](https://gainium.io/help/price-filters) set a maximum entry price, so a bot does not open a deal after the move has run far past your level. A [trailing stop loss](https://gainium.io/help/trailing-stop-loss) protects the gain if the breakout holds and then fails.

**Automate the screen.** An [automation](https://gainium.io/help/automations) can use a Screener condition with the same three filters: price change 24h at least 5, volume change at least 50, volume at least $5M. "Coin matches" fires for one coin you already have a bot for. "At least N coins match" can tell you when breakouts are spreading across the market. Screener results in automations refresh every 5 minutes, but the underlying fields change with the 5-hour sync. The free [Chrome extension](https://gainium.io/help/screener-extension) notifies you when a new coin meets a saved filter.

**When it fails:** on a sideways market most breakouts fall back into the range, and a bot that buys each one collects small losses. Check [market breadth](https://gainium.io/market/breadth) first. When few coins are above their averages, cut the bot's size or wait.
