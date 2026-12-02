---
title: 'Crypto Pump Scanner: Unusual Price and Volume Moves'
slug: unusual-moves
description: 'Coins up or down 10% or more in 24 hours while volume at least doubled, with $1M or more traded. Both directions, largest move first.'
h1: Unusual crypto moves
question: 'Which coins moved hard on a surge in volume, up or down?'
updated: '2026-12-02'
related: [volume-spikes, breakouts, top-gainers]
view:
  filters:
    - {column: absChange24h, op: gte, value: 10}
    - {column: volumeChange24h, op: gte, value: 100}
    - {column: volume24h, op: gte, value: 1000000}
  sort: {column: absChange24h, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, volumeChange24h, sparkline7d]
faq:
  - q: What is an unusual move here?
    a: 'A 24-hour price change of 10% or more in either direction, with 24-hour volume up 100% or more against the previous 24 hours, and at least $1M traded. The largest move comes first, whichever the direction. The sign of the 24h change column tells you whether the coin rose or fell.'
  - q: Does this list find pump and dump schemes?
    a: 'No. It finds large moves on a volume surge. That is a fact about price and volume, not about who traded or why. Listings, news, unlocks and coordinated buying can all produce the same row.'
  - q: Why both directions?
    a: A sudden fall on doubled volume is as unusual as a sudden rise. Showing both stops the list from looking like a buy list.
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume and the 24h change come from CoinGecko through the coin data sync, about every 5 hours, so a move that lasts only minutes may never appear.'
  - q: Can I trade these moves with a bot?
    a: 'Yes, with care. A move this size can reverse quickly. A grid bot set around the new range, or a DCA bot with a tight take profit, trades the swing without betting on the direction. Keep the position small and test it in paper trading first.'
---

This list shows coins whose price moved 10% or more in 24 hours, up or down, while their 24-hour volume at least doubled, among coins trading $1M or more. It is sorted by the size of the move, so a −25% row ranks above a +18% row. Traders use it to see which coins had an out-of-pattern day and to decide whether the move is something a bot can trade or something to stay away from.

## What the list is for

Most coins on most days move a few percent on roughly the volume they traded the day before. This list keeps the exceptions: a double-digit move with at least twice the trading behind it.

It helps you in three ways:

- It shows the coins where something happened, in either direction, before you decide whether you care why.
- It warns you about coins you already hold or run a bot on. A grid bot on a coin that just fell 20% is probably out of its range.
- It gives you candidates for range and swing setups, because coins often trade wide for a while after a move like this.

The list does not say why a coin moved. A listing, a hack, an unlock, a delisting notice, news or coordinated buying all produce the same numbers.

## How the three filters were chosen

**Absolute 24h change of 10% or more.** The filter uses the size of the move and ignores direction, so rises and falls compete on one list. 10% is about twice the threshold of the [breakouts list](https://gainium.io/crypto-screener/breakouts). On a normal day it removes almost all large coins.

**24h volume change of +100% or more.** Volume must at least double. This removes big moves on ordinary trading, which are often thin coins drifting. Doubling is a stricter test than the +50% on the breakouts list.

**24h volume of $1M or more.** The floor is low on purpose. Unusual moves happen most on small coins, and a higher floor would hide most of them. The cost is noise: at $1M a few large orders can produce a row. Raise the floor if you only want coins you can trade in size.

## How to read the columns

| Column | What it tells you here |
| --- | --- |
| 24h change | Direction and size. A minus sign means a fall. The ranking uses the size, without the sign. |
| 24h volume change | How unusual the trading was. +120% is about twice the previous day. +2,000% is about twenty-one times. |
| 24h volume | Dollars traded, summed across the markets the coin data covers. Near $1M, treat the row with care. |
| 7d change | Whether the move came out of a quiet week or extended one. |
| 7-day sparkline | The shape of the move. A vertical last segment after a flat week is a one-day event. |

Show the **absolute 24h change** column if you want to see the ranking value directly. Show **perp venues** to see whether the coin has perpetual futures markets, which matters if you want to trade the move short.

## Reading a row: three examples

All numbers are hypothetical and only show how to read a row.

**Example 1: a sharp rise from nothing.** Say a row shows +42% in 24h, volume up 1,800%, $3M traded, and +40% over 7 days. Almost the whole week's move happened in one day, on about nineteen times the previous day's volume, and the dollar volume is small. A few buyers could have caused this. Many moves of this shape give back much of the gain within days. Do not chase it with a market buy.

**Example 2: a fall on heavy volume.** Say a row shows −23% in 24h, volume up 340%, $60M traded, and −30% over 7 days. Sellers arrived in size on a coin already weak. Check the news for an unlock, a delisting or a security issue before you treat it as a dip to buy. A coin can keep falling on heavy volume for days. The [top losers list](https://gainium.io/crypto-screener/top-losers) shows falls without the volume condition.

**Example 3: a large move on a large coin.** Say a row shows +14% in 24h, volume up 130%, $400M traded, and a market cap rank inside the top 50. Large coins rarely make this list, so a row like this usually reflects broad news. Check [market breadth](https://gainium.io/market/breadth) and [Bitcoin dominance](https://gainium.io/market/bitcoin-dominance) to see whether other coins moved too.

## When the list misleads

**The list shows the move, not the reason.** It cannot tell a listing announcement from coordinated buying or a hack. Treat every row as unexplained until you have read the news.

**Thin previous day.** A coin that traded $150,000 yesterday and $1.2M today shows +700%. The doubling test is passed easily by coins that are usually almost dead.

**Aggregated volume.** The volume is summed across the markets the data covers. Much of it may be on a venue you do not use, and your venue's book may be thin.

**Moves that reverse inside the window.** The 24h change compares two moments. A coin that rose 30% and fell back to +8% does not qualify. A coin that rose 12% in the last hour of the window does. The sparkline helps, but it shows days, not hours.

**Data lag.** Volume and change fields come from the coin data sync, about every 5 hours. Prices refresh about hourly. A move can be over before it appears. Compare the price column with the 24h change: they can disagree because the price is newer.

**New listings.** A coin's first day of trading on a large venue often shows a huge change and volume jump. There is little history to compare with.

## How to change the filters in the table

Change any filter in the table. The URL keeps your version, so you can bookmark or share it. CSV export saves the rows.

- **Raise the minimum on 24h volume** to $10M. Most single-trader rows disappear, and the list fits coins you can actually trade.
- **Replace the absolute change filter with a 24h change filter** of +10% or more to see only rises, or −10% or less to see only falls.
- **Raise the 24h volume change minimum to 300%** for fewer, more extreme rows.
- **Add a maximum on market cap rank**, such as 500, to remove the smallest coins.
- **Show the volatility 7d column.** A 12% move on a coin with 3% weekly volatility is far more unusual than the same move on one at 15%.
- **Show distance from all-time high** to see whether a rise is a recovery from a deep drawdown or a move near the top.

## Using unusual moves with a Gainium bot

A coin that just moved this much is hard to trade on direction. Bots that trade the swing, or that wait for the move to settle, fit it better.

**Start from a row.** "Start a bot" opens tested bot setups for that coin. "Open in the screener" opens the coin in the Gainium app's screener. Test any setup in [paper trading](https://gainium.io/help/paper-trading-forward-testing) and with a [backtest](https://gainium.io/help/backtesting-trading-bots) before you fund it.

**Grid across the new range.** After a large move, many coins swing inside a wider range. A grid bot set across that range trades both directions. Use [Bollinger Band Width](https://gainium.io/indicators/bbw) or [ATR](https://gainium.io/indicators/atr) to size the range and the [grid step](https://gainium.io/help/grid-step). If price leaves the range, the bot waits; see [what happens when the price is out of range](https://gainium.io/help/what-happens-when-the-price-is-out-of-range).

**Short a spike on a futures venue.** If the perp venues column shows futures markets, a short DCA bot can trade a fade after a sharp rise, with safety orders above the entry. Check [funding rates](https://gainium.io/market/funding-rates) first: crowded longs pay funding to shorts, crowded shorts the opposite. If the move keeps going, you can [reverse a futures bot](https://gainium.io/help/reverse-futures-bot-direction) from short to long. A [hedge bot](https://gainium.io/help/hedge-bots) runs a long and a short leg together on one pair, for a coin where you expect a swing but not a direction.

**Wait for the move to settle.** A DCA bot with an [RSI](https://gainium.io/indicators/rsi) condition, such as RSI back under 70 after a rise, enters after the first burst instead of at its top.

**Watch for it automatically.** An [automation](https://gainium.io/help/automations) Screener condition takes price change 24h, not its absolute value. Use two Screener conditions in an ANY group: one with price change 24h at least 10, one with at most −10, each with volume change at least 100 and volume at least $1M. With "coin matches" on a coin you run a grid bot on, the automation can stop the bot or send a Telegram message when that coin makes an unusual move. Screener results in automations refresh every 5 minutes, but the fields underneath change with the 5-hour sync.

**When it fails:** these coins can gap past any stop, and a small coin's book can empty in minutes. Size each position so that a further 30% move against you is survivable.
