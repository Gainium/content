---
title: 'Altcoin Screener: Mid-Cap Coins With the Best 7 Days'
slug: altcoin-movers
description: 'Altcoins ranked 21 to 300 by market cap with the strongest 7-day price change and $5M or more traded in 24 hours. Free, filterable list.'
h1: Altcoin movers
question: Which mid-cap altcoins performed best over the last 7 days?
updated: '2026-12-02'
related: [top-gainers, breakouts, volume-spikes]
view:
  filters:
    - {column: marketCapRank, op: between, value: [21, 300]}
    - {column: volume24h, op: gte, value: 5000000}
  sort: {column: change7d, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, marketCapRank, sparkline7d]
faq:
  - q: Which coins count as altcoins here?
    a: 'Coins ranked 21 to 300 by market cap. The top 20 are left out, so Bitcoin, Ether and the largest coins do not crowd the list, and coins below rank 300 are left out as too thin.'
  - q: Why 7 days and not 24 hours?
    a: 'A 7-day change is less noisy than a single day. It shows which coins held a move, which suits picking coins for bots that run for days or weeks.'
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. The 7d change, market cap rank and volume come from the coin data sync, about every 5 hours.'
  - q: Is it altcoin season when this list is green?
    a: 'Not necessarily. A few altcoins rise every week. Whether most of them beat Bitcoin is a market-wide question, answered on the altcoin season page.'
  - q: What volume floor applies?
    a: 'At least $5M traded in 24 hours, so a bot can enter and leave without moving the price.'
---

This list shows every altcoin ranked 21 to 300 by market cap that trades at least $5M in 24 hours, sorted by 7-day price change with the strongest week at the top. Traders use it to find mid-cap coins that held a move for a week, as candidates for bots that run for days rather than hours.

## What the list is for

Most daily movers lists are crowded with two kinds of coin. At the top end, Bitcoin, Ether and the largest caps move little in percent but dominate volume. At the bottom end, tiny coins jump 50% on a few trades. This list cuts both ends and measures the middle over a week instead of a day.

A 7-day window filters out much of the noise that fills a 24-hour list. A coin that spiked and fell back the same day drops out. A coin that rose and held stays. That suits traders who:

- pick coins for DCA or grid bots that run for days or weeks;
- rotate a multi-coin bot towards the stronger part of the altcoin market;
- want a short list to research by hand, then test.

For the same idea over 24 hours and the whole market, use [top gainers](https://gainium.io/crypto-screener/top-gainers).

## How the filters were chosen

**Market cap rank 21 to 300.** The top 20 by market cap are left out. Those coins move with the market as a whole, and their 7-day change mostly tracks Bitcoin. Rank 300 is the lower edge because, below it, market caps shrink fast and a week's change can come from a small amount of buying.

**24h volume of $5M or more.** Rank alone does not guarantee trading. Some coins have a high market cap from a large supply and little trading. The $5M floor keeps coins a bot can enter and leave without moving the price much. How many coins it removes depends on how active the market is.

**Sort by 7d change, descending.** The coin with the largest 7-day rise sits at the top. Scroll to the bottom to see the weakest altcoins in the same band.

## How to read the columns

The default columns are symbol, name, price, 24h change, 7d change, 24h volume, market cap rank and the 7-day sparkline.

- **7d change** is the sort key: the price change over 7 days, in percent.
- **24h change** tells you what the last day added to the week. Compare the two. They decide whether the move is still going.
- **Market cap rank** tells you how large the coin is. A 30% week at rank 40 needed far more money than a 30% week at rank 280.
- **24h volume** is the coin's volume in USD, summed across the markets the coin data covers, not one exchange.
- **Sparkline** shows the path of the week. A steady climb and a single jump can produce the same 7d change.

Prices refresh about hourly. The 7d change, rank and volume come from CoinGecko through the coin data sync, about every 5 hours.

## Reading a row: three examples

All numbers below are hypothetical.

**A steady climber.** Say a row shows +35% over 7 days, +4% in 24 hours, rank 65 and a sparkline that rises in steps. The coin gained on most days and is still rising today. This is the pattern the list is built to find. A DCA bot with a trend filter fits it: it buys pullbacks while the trend holds.

**A one-day jump.** Say a row shows +32% over 7 days, -9% in 24 hours and a sparkline that is flat for six days and then jumps. The week's gain came from one event and is already being given back. It ranks near the steady climber, but it is a different coin to trade. Check whether the jump came with volume. The [volume spikes](https://gainium.io/crypto-screener/volume-spikes) list shows that.

**A large move low in the band.** Say a row shows +60% over 7 days at rank 270, with $6M of volume. The coin may have climbed into the top 300 during the week. A small base makes percentages large. Its rank can fall back out just as fast, and $6M spread across many markets can mean a thin book on your exchange.

## When the list misleads

- **Rank moves.** A coin that rises into the band from rank 320 enters the list with its whole 7-day gain. A coin that rises out of the top 20 leaves it.
- **Supply changes.** Market cap is price times circulating supply. An unlock or a supply correction in the data can move a coin's rank with no change in price.
- **Aggregated volume.** The $5M is a sum across markets. One exchange may carry most of it.
- **Data lag.** The 7d change updates with the 5-hour sync. A coin that fell sharply since then still shows its old gain.
- **Campaigns and listings.** A new exchange listing or a promotion can drive a week of buying that ends when the event ends.
- **Market-wide weeks.** In a strong week most altcoins rise, and the list fills with green that says more about the market than about each coin. The [altcoin season](https://gainium.io/market/altcoin-season) page measures how many altcoins beat Bitcoin. The [Bitcoin dominance](https://gainium.io/market/bitcoin-dominance) page shows Bitcoin's share of the market. Use them to tell a coin's own move from the tide.

## How to adapt the filters

- **Narrow the rank** to 21 to 100 to keep established mid caps, or 100 to 300 for smaller ones.
- **Raise the minimum on 24h volume** to $20M if your bot trades a few thousand dollars per order.
- **Sort by 30d change** and show the 30d column to find coins with a month of strength rather than a week.
- **Show distance from all-time high.** A coin up 40% on the week but still -85% from its high is recovering. A coin near its high is in price discovery, with no old sellers above.
- **Add a filter on 24h change** of 0% or more to keep only coins still rising today.
- **Filter by categories** to compare coins within one sector.
- **Show volatility 7d** to see how rough the week was. A 30% gain with 7-day volatility of 40% was a rough ride.

For breaks out of a range on any coin, use [breakouts](https://gainium.io/crypto-screener/breakouts).

## How to use it with a Gainium bot

**Start a bot from a row.** Click **Start a bot** on a row to open that coin's tested bot setups. Open in the screener to see it in the app's screener.

**DCA bot with a trend filter.** A long DCA bot with a start condition such as price above its 50-period [moving average](https://gainium.io/indicators/moving-averages) keeps opening deals while the trend holds. It stops opening new ones when price falls below. [ADX](https://gainium.io/indicators/adx) above a threshold is another way to require a trend before the first order.

**Multi-coin bots.** Put several coins from the list into one bot. The [multi-coin combo bot](https://gainium.io/help/multi-coin-combo-bots) article explains how deals spread across pairs.

**Rotate with automations.** An [automation](https://gainium.io/help/automations) can watch a screener condition, for example market cap rank 21 to 300, 7d change above 20% and volume above $5M. With "coin matches" it can start a bot when a chosen coin qualifies and stop it when the coin drops out. Automations can also set a [global variable](https://gainium.io/help/global-variables) that bots read.

**Saved filters.** The free [Chrome extension](https://gainium.io/help/screener-extension) saves filters and sends notifications, if you want this list on hand outside the site.

Run a new coin with [paper trading](https://gainium.io/help/paper-trading-forward-testing) first. A week of strength is a short history.

**When it fails:** momentum in mid caps reverses fast. A bot that buys the top of a 7-day run can open its first deal just as the move ends, and the 5-hour data lag makes that more likely.
