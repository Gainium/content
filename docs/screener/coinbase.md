---
title: 'Coinbase Crypto Screener: Most Volatile Coins on Coinbase'
slug: coinbase
description: 'Coins that trade on Coinbase, sorted by 7-day volatility, with $10M or more traded in 24 hours. Free Coinbase screener with a bot one click away.'
h1: Coinbase crypto screener
question: Which coins on Coinbase swing the most?
updated: '2026-12-02'
related: [binance, bybit, okx]
view:
  filters:
    - {column: exchanges, op: in, value: [coinbase]}
    - {column: volume24h, op: gte, value: 10000000}
  sort: {column: volatility7d, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, volatility7d, sparkline7d]
faq:
  - q: Which coins are on the Coinbase screener?
    a: 'Every coin with a Coinbase spot market and at least $10M traded in 24 hours across all venues, sorted by 7-day volatility, widest swings first. You can change the filters, the sort and the columns in the table.'
  - q: Is the volume Coinbase volume?
    a: No. The volume is the coin's 24-hour volume across the markets the coin data covers. Check the market on Coinbase itself before you size a bot.
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume, volatility and the 24h and 7d changes come from CoinGecko through the coin data sync, about every 5 hours.'
  - q: Can I short these coins with a bot?
    a: 'No. Gainium trades Coinbase as spot only, so bots there buy and sell coins you hold. For short bots, use a venue with futures.'
  - q: Why sort by volatility?
    a: 'Grid and DCA bots earn from price swinging back and forth. A coin with a wide 7-day range gives them more fills than a flat one, and more risk of a breakout through the range.'
---

This list is every coin with a Coinbase spot market and at least $10M traded in 24 hours, sorted by 7-day volatility, widest swings first. Gainium trades Coinbase as spot only, under one venue code, `coinbase`. Traders use the list to find coins on Coinbase that swing enough for a long grid or a DCA bot that buys dips.

## What the list is for

Coinbase is the venue on these pages with the fewest moving parts for a bot. Gainium connects to one Coinbase market type, spot. There are no futures, no margin and no shorts. Every bot you run there buys a coin with your quote balance and sells it back later.

That shapes how to read this list. On a futures venue, a coin falling 25% in a week is a short candidate. On Coinbase it is either a dip to buy in steps or a coin to leave alone. Each row poses one question: would you hold this coin through its own 7-day range?

The list is also short. Coinbase lists fewer coins than the other venues Gainium connects to, and the $10M floor trims it further. Compare it with the [Binance list](https://gainium.io/crypto-screener/binance) to see what the larger venues add, or with the [Kraken list](https://gainium.io/crypto-screener/kraken), the other venue here with a short listing.

## How the filters were chosen

**Exchanges includes `coinbase`.** One code, one market type. Every row is a coin you can trade on Coinbase spot from a Gainium connection.

**24h volume of $10M or more.** This drops coins with too little trading for a bot to fill orders at the prices it sets. The figure is summed across all venues the coin data covers. On Coinbase the large coins trade deep. Smaller listings can have a thin share of their total volume there.

**Sort by 7-day volatility.** A long-only bot earns from the coin coming back up after it dips. The wider the swing, the more dips and recoveries a grid can catch, and the deeper the drawdown it has to sit through.

## How to read the columns

- **Volatility 7d** is the width of the coin's 7-day range as a percentage. On a long-only venue, read it as the drawdown your bot may sit in. A coin at 18% can be 18% below your entry before the range turns.
- **7d change** tells you whether the swing was a range or a move. A negative 7d change with high volatility is a fall, which a long bot buys into.
- **24h change** shows today's direction inside the week.
- **24h volume** is the coin's total across venues, in USD.
- **Sparkline** shows the path. For a long-only grid, look for a floor the price kept returning to.

Add the distance from all-time high column. On a spot-only venue it tells you how far the coin has already fallen from its peak, which matters for a bot that can only profit going up.

## Reading a row: three examples

These numbers are hypothetical.

**A range a long grid can work.** Say a row shows 7-day volatility of 14%, a 7d change of +1% and $250M in 24h volume. The sparkline bounced off the same low three times. A spot grid across that band buys near the floor and sells near the top. If price breaks out above, the grid sells all its coins and stops trading. You keep the gains in quote currency and miss the rest of the climb.

**A fall that looks like volatility.** Say a row shows 7-day volatility of 26%, a 7d change of -21% and a 24h change of -4%. A long grid here would buy all the way down and hold coins worth less than it paid. A DCA bot can work if you want to own the coin, with safety orders spaced for a further drop. On Coinbase there is no short side, so the other choice is to skip the row.

**A coin near its high.** Say a row shows 7-day volatility of 19%, a 7d change of +16%, and distance from ATH of -3%. The coin is close to its peak after a strong week. A long grid started here sells its coins quickly if the climb continues. If it reverses, the grid buys every step of the fall. Waiting for the 7d change to cool costs you nothing on a spot venue.

## Where the list misleads

- **Volume is not Coinbase volume.** $15M across venues can be a small amount on Coinbase. Check the Coinbase order book for the pair.
- **Quote currency.** The table's price and volume are in USD. The pair your bot trades may be quoted in something else. Check its own chart before you set grid bounds.
- **The 5-hour sync.** Volume, volatility and the change columns update about every 5 hours. Prices update about hourly. A row can look calm while the coin is moving.
- **A new Coinbase listing.** A coin can gain a lot of volume when it is first listed on Coinbase. The 7-day numbers then include that listing move, which is not a range.
- **No exit to the short side.** A futures venue lets you flip a bot when the trend turns. On Coinbase the only defence is a stop loss or not starting.

## How to adapt the filters

- **Tighter drawdown.** Set a maximum on volatility 7d around 10%. The rows left suit a long grid with a smaller worst case.
- **Avoid falling coins.** Show the 7d change column and set a minimum of -5%. This drops coins that fell through their range.
- **Larger coins.** Raise the minimum on 24h volume to $100M, or filter market cap rank to the top 50. Coinbase's large coins have the deepest books.
- **Buy deep dips on purpose.** Show distance from ATH and sort by it. Coins far below their high are candidates for a slow DCA, if you would hold them anyway.
- **Longer view.** Show the 30d change column. A coin with a flat 30d and a wide 7d range has been ranging, not trending.

The table state is kept in the URL, so you can bookmark or share a tuned view and export it as CSV.

## Using it with a Gainium bot on Coinbase

**Connect Coinbase with an ECDSA key.** Create the key in the Coinbase Developer Platform with View and Trade permissions, and leave Transfer off. Under advanced settings, set the signature algorithm to ECDSA. Coinbase pre-selects Ed25519, and Gainium does not support Ed25519 keys. Add Gainium's IP addresses to the allowlist. In Gainium, paste the full key name and the whole private key, including its begin and end lines. Steps: [Connect to Coinbase](https://gainium.io/help/connect-to-coinbase).

**Start from a row.** Click Start a bot on a row to open that coin's tested bot setups, then pick Coinbase as the exchange.

**Bots that fit a spot-only venue:**

- A DCA bot buys more as price drops and sells at a take profit. The [DCA bot walkthrough](https://gainium.io/help/dca-bot-set-up-walkthrough) covers safety orders.
- A spot grid holds both the coin and the quote currency and trades the band between them. Read [what happens when price leaves the range](https://gainium.io/help/what-happens-when-the-price-is-out-of-range) first.
- [Price filters](https://gainium.io/help/price-filters) stop a bot from buying above a price you set, useful for a coin near its high.
- An indicator start condition such as [RSI](https://gainium.io/indicators/rsi) below 30 delays the first buy until a dip.

**Test first.** [Backtest](https://gainium.io/help/backtesting-trading-bots) on a stretch where the coin fell, since that is the long-only bot's worst case. Then forward-test with [paper trading](https://gainium.io/help/paper-trading-forward-testing).

**Automate the screen.** An [automation](https://gainium.io/help/automations) can use a Screener condition, such as volatility 7d above 12% and 7d change above -5%. Screener results refresh every 5 minutes. When it holds, it can start your Coinbase bot or send you a notification.

**When it fails:** a coin that falls out of its range keeps falling, and a long-only bot holds it all the way. Coinbase gives you no short hedge. Set a stop loss, or size the bot so the loss at the bottom of a wider range is one you accept.

More on running bots on this venue: [Coinbase trading bot](https://gainium.io/coinbase).
