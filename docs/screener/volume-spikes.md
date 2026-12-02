---
title: 'Crypto Volume Scanner: Biggest 24h Volume Spikes'
slug: volume-spikes
description: 'Coins whose 24-hour trading volume rose the most, among coins trading $10M or more. Free, filterable list with a bot one click away.'
h1: Crypto volume spikes
question: Which coins have the biggest jump in trading volume?
updated: '2026-12-02'
related: [breakouts, unusual-moves, top-gainers]
view:
  filters:
    - {column: volume24h, op: gte, value: 10000000}
  sort: {column: volumeChange24h, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, volumeChange24h, sparkline7d]
faq:
  - q: What counts as a volume spike here?
    a: 'The list ranks coins by the percentage change in 24-hour trading volume against the previous 24 hours. Only coins with at least $10M traded in 24 hours are included, so a coin going from $5,000 to $50,000 never tops the list.'
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume and the volume change come from CoinGecko through the coin data sync, about every 5 hours, so a spike can reach the table a few hours after it started.'
  - q: Does a volume spike mean the price will move?
    a: 'No. A spike says more coins changed hands, not which way price goes next. Check the 24h column: a spike with a flat price is often a listing, an unlock or an exchange campaign.'
  - q: Can I get an alert instead of checking the page?
    a: 'Yes. The free Gainium Chrome extension can save a filter such as volume change above 200% and notify you when a new coin meets it. An automation in the Gainium app can send a message or start a bot when a coin passes your own volume threshold.'
  - q: Why is a big coin missing?
    a: 'Large coins rarely double their volume in a day. They show up near the top only when their own volume jumps, not because they trade a lot.'
---

This list ranks every coin that trades at least $10M in 24 hours by how much its 24-hour volume rose against the previous 24 hours. The top row is the coin whose trading grew the most in percentage terms, not the coin that trades the most. Traders use it to see where attention arrived before deciding whether the price move is worth a bot.

## What the list is for

A volume spike is the first visible trace of something changing on a coin. A listing, an unlock, a news story or a large holder moving funds all show up as more coins changing hands. Price may follow, or it may not.

The list helps two kinds of reader:

- A trader picking coins for a bot who wants pairs with enough activity to fill orders at the expected price.
- A trader watching for the start of a move, who will check the chart before acting.

It is not a buy list. Many rows can be coins whose price barely moved.

## How the filters were chosen

The table opens with one filter and one sort.

**24h volume of $10M or more.** This floor removes coins where the previous day was nearly empty. A coin that traded $20,000 yesterday and $200,000 today shows +900%, and a single trader can cause that. At $10M the spike needs real money behind it. The floor also removes most coins you could not trade in size without moving the price yourself.

**Sorted by 24h volume change, highest first.** The ranking value is the percentage change, so a small coin going from $8M to $30M ranks above a large coin going from $2B to $3B. That is deliberate: the page answers "where did trading jump", not "where is trading biggest".

Every coin that passes the floor is in the table, not only the top rows. Scroll or sort to see the rest.

## How to read the columns

| Column | What it tells you here |
| --- | --- |
| 24h volume change | The ranking value. Volume in the latest 24 hours against the 24 hours before, in percent. +100% means volume doubled. |
| 24h volume | The size of the spike in dollars, summed across the markets the coin data covers. It is not the volume on one exchange. |
| 24h change | Which way price went while volume rose. This column decides what kind of spike you are looking at. |
| 7d change | Whether the spike sits at the start of a move or several days into it. |
| 7-day sparkline | The shape of the week. A flat line that turns up at the right edge reads differently from a staircase. |

Two columns are hidden by default and worth showing for this list: **market cap rank**, to see how large the coin is, and **exchanges**, to see where Gainium can trade it.

## Reading a row: three examples

The numbers below are made up to show the method.

**Example 1: volume and price together.** Say a row shows volume up 320%, 24h volume of $45M, price +16% in 24h and +4% over 7 days. The sparkline is flat until the last day. Buyers arrived on a coin that had been quiet. This is the row most traders are looking for. It also appears on the [breakouts list](https://gainium.io/crypto-screener/breakouts), which requires price and volume to rise together.

**Example 2: volume with no price change.** Say a row shows volume up 450% and price +0.4%. Something moved a lot of coins without changing the price. Common causes are an exchange trading campaign, a token swap or migration, or coins moving between venues. A bot entering on this row has no move to trade. Check the coin's news before you treat it as a signal.

**Example 3: volume on a fall.** Say a row shows volume up 280%, price −14% in 24h and −22% over 7 days. This is selling, and it has lasted all week. The spike may mark heavy selling near a low or the middle of a longer decline. The list cannot tell which. The [top losers list](https://gainium.io/crypto-screener/top-losers) shows the same coin from the price side.

## When the list misleads

**A quiet previous day.** The ranking is a ratio. If the previous 24 hours were unusually thin, normal trading today looks like a spike. The $10M floor limits this but does not remove it. Compare the 24h volume with what the coin usually trades before you read much into the percentage.

**Aggregated volume.** The volume column sums the markets the coin data covers. A coin can show $40M in total while the exchange you trade on carries a small share of it. Order book depth on your venue is what fills your orders.

**Stablecoins and wrapped tokens.** Stablecoin volume jumps when the whole market moves, and wrapped or staked versions of large coins follow their parent. Their price barely changes. Add a minimum on absolute 24h change to push them out, or check the categories column.

**Scheduled events.** Token unlocks, new listings and exchange campaigns create volume on a known date. The spike is real, but it does not mean new demand.

**Data lag.** Volume and change fields come from CoinGecko through the coin data sync, about every 5 hours. Prices refresh about hourly. A spike that started an hour ago may not be in the table yet, and the price column can be newer than the 24h change beside it. A spike that lasted 30 minutes may never show.

## How to change the filters in the table

Every filter, sort and column can be changed in the table above, and the URL keeps the state, so you can bookmark or share your version.

- **Raise the minimum on 24h volume** to $50M or $100M. The list then shows spikes on coins you can trade in size, and stablecoin noise drops.
- **Add a minimum on 24h volume change**, such as 100%, to keep only coins whose volume at least doubled.
- **Add a minimum on 24h change** of +5% to keep spikes with a price rise. That turns the list into something close to the breakouts preset.
- **Add a maximum on market cap rank**, such as 300, to drop small coins that reverse fast.
- **Sort by 24h volume instead of volume change** to see the largest spikes in dollar terms.
- **Show the volatility 7d column** to see whether the coin usually swings this much. A spike on a coin that rarely moves is more unusual than one on a coin that always does.

Export the result as CSV if you want to track it in a spreadsheet. The [screener guide](https://gainium.io/help/master-the-screener-for-volatility-volume-and-breakout-trading) covers the full set of filters.

## Using a volume spike with a Gainium bot

A volume spike is a reason to look at a coin, not an entry by itself. Let the bot decide when to enter.

**Start from a row.** Each row has two actions. "Open in the screener" opens the coin in the Gainium app's screener, where the same filters apply. "Start a bot" opens tested bot setups for that coin. Run any setup in [paper trading](https://gainium.io/help/paper-trading-forward-testing) first, and [backtest it](https://gainium.io/help/backtesting-trading-bots) on the coin's recent history.

**Add a volume condition to the bot.** A DCA bot can wait for an indicator start condition. The [Volume Oscillator](https://gainium.io/indicators/volume-oscillator) above zero means short-term volume is above its longer average. [On-Balance Volume](https://gainium.io/indicators/on-balance-volume) rising means volume is going with up days. Pair either with a trend condition such as price above [VWAP](https://gainium.io/indicators/vwap), so the bot does not buy volume that comes from selling.

**Keep multi-coin bots on liquid coins.** The [volume filter](https://gainium.io/help/volume-filter) limits a multi-coin bot to the top N coins by trading volume. It works on total volume, not on volume change, so it complements this list rather than copying it.

**Automate the check.** An [automation](https://gainium.io/help/automations) can use a Screener condition with up to 5 filters, for example 24h volume at least $10M and volume change at least 200%. Use "coin matches" for one coin you already run a bot on, and start that bot or send a Telegram message when it passes. Screener results in automations refresh every 5 minutes, but the volume fields underneath change only with the 5-hour sync. The free [Chrome extension](https://gainium.io/help/screener-extension) does the same for alerts: save the filter and it notifies you when a new coin meets it.

**When it fails:** a bot that enters on every spike buys a lot of campaign and unlock volume with no follow-through. Require a price condition as well, or use the [breakouts](https://gainium.io/crypto-screener/breakouts) or [unusual moves](https://gainium.io/crypto-screener/unusual-moves) lists, which already require one.

For the market-wide view, [market breadth](https://gainium.io/market/breadth) shows whether many coins are rising at once, and [open interest](https://gainium.io/market/open-interest) shows whether futures positions grew with the spot volume.
