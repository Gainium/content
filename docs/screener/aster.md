---
title: 'Aster Screener: Most Volatile Coins on Aster'
slug: aster
description: 'Coins that trade on Aster, sorted by 7-day volatility, with $10M or more traded in 24 hours. Free Aster screener with a bot one click away.'
h1: Aster crypto screener
question: Which coins on Aster swing the most?
updated: '2026-12-16'
related: [hyperliquid, futures, binance]
view:
  filters:
    - {column: exchanges, op: in, value: [aster, asterUsdm]}
    - {column: volume24h, op: gte, value: 10000000}
  sort: {column: volatility7d, desc: true}
  columns: [symbol, price, change24h, change7d, volume24h, volatility7d, sparkline7d]
faq:
  - q: Which coins are on the Aster screener?
    a: 'Every coin with at least one Aster market Gainium trades (USDⓈ-M perpetuals, plus a smaller spot market) and at least $10M traded in 24 hours across all venues, sorted by 7-day volatility, widest swings first. You can change the filters, the sort and the columns in the table.'
  - q: Is the volume Aster volume?
    a: No. The volume is the coin's 24-hour volume across the markets the coin data covers. Check the market on Aster itself before you size a bot.
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume, volatility and the 24h and 7d changes come from CoinGecko through the coin data sync, about every 5 hours.'
  - q: Can I short these coins with a bot?
    a: 'Yes, on coins with a perpetual market on Aster. Gainium runs DCA, grid and combo bots long or short on Aster perpetuals. On the spot market bots trade long only.'
  - q: Why sort by volatility?
    a: 'Grid and DCA bots earn from price swinging back and forth. A coin with a wide 7-day range gives them more fills than a flat one, and more risk of a breakout through the range.'
---

This list is every coin with an Aster market that Gainium trades and at least $10M traded in 24 hours, sorted by 7-day volatility, widest swings first. Aster markets here means USDⓈ-M perpetuals (`asterUsdm`) and the smaller spot market (`aster`). Traders use it to pick coins for long or short perp bots on Aster.

## What the list is for

Aster is an on-chain exchange, and most of its coins trade as perpetuals. That makes this list closer to the [Hyperliquid list](https://gainium.io/crypto-screener/hyperliquid) than to the spot-first venues. Most rows are coins you can trade in either direction. A wide 7-day swing is a candidate for a long grid, a short grid or a DCA bot on either side, depending on the shape.

It suits traders who:

- Run perp bots from a wallet and want to know which coins move enough to fill a grid.
- Want a short candidate, a coin that fell through its range with volume behind it.
- Compare the same coin across on-chain venues before choosing where to run a bot.

Compare it with the [futures list](https://gainium.io/crypto-screener/futures), which covers perpetuals on every venue.

## How the filters were chosen

**Exchanges includes an Aster market.** A coin passes if `aster` or `asterUsdm` is in its exchanges column. Most rows carry the perp code. Fewer have a spot market.

**24h volume of $10M or more.** This removes coins with too little trading to fill bot orders. The volume is summed across all the markets the coin data covers, centralised venues included. It is not Aster's own volume.

**Sort by 7-day volatility.** Perp bots, long or short, need price to move. The widest swings come first. With leverage, a wide swing is also a wider liquidation risk, so read the top rows with your margin in mind.

## How to read the columns

- **Volatility 7d** is the width of the coin's 7-day range as a percentage. On a perp with 5x leverage, a 20% range is a 100% swing on your margin.
- **7d change** tells you the direction. A large negative 7d change with high volatility is a short candidate. A flat 7d change is a range for a grid.
- **24h change** shows whether the move is still running today.
- **24h volume** is the coin's total across venues, in USD.
- **Sparkline** shows the week. Repeated highs and lows suit a grid. One slope suits a directional DCA bot.

Add the perp venues column. A coin listed on many perp venues usually has deeper liquidity and more arbitrage keeping its Aster price in line. A coin on one or two perp venues can drift.

## Reading a row: two examples

These numbers are hypothetical.

**A range for a neutral grid.** Say a row shows 7-day volatility of 16%, a 7d change of +1% and a sparkline with four touches of each edge. A grid across the band fills on both sides.

**A grid with a fee problem.** Say a row shows 7-day volatility of 9% and you plan a grid with 0.2% steps. Each round trip earns about 0.2% before fees. On the Free integration, Gainium adds a 0.045% builder fee on each side of a perpetuals trade, on top of Aster's fees. That takes a large share of each step. Widen the steps or connect with the Regular integration on a paid plan, which has no builder fee.

## Where the list misleads

- **Aggregated volume.** A coin can pass on centralised-venue volume and be thinner on Aster. Look at the Aster book for the perp.
- **The 5-hour sync.** Volume, volatility and the change columns update about every 5 hours. Prices update about hourly. Perps move faster than that. Open the chart before you start a bot.
- **Funding.** A volatile perp can carry a high funding rate. The table does not show it. A short that pays funding every interval loses money while price stands still. Check [funding rates](https://gainium.io/market/funding-rates) for the coin.
- **New perp listings.** A coin newly listed as an Aster perp can have a wide early range that does not repeat.

## How to adapt the filters

- **Perps only.** Narrow the exchanges filter to `asterUsdm`.
- **Spot only.** Narrow it to `aster` to see the smaller spot market, where bots trade long only.
- **Deeper coins.** Raise the minimum on 24h volume to $100M, or set a minimum on perp venues of 5 or more.
- **Shorts.** Show the 7d change column and keep rows below -10%. Sort by 24h change to see which are still falling.
- **Grids.** Keep 7d change between -5% and +5%, and set a minimum of 8% on volatility 7d so the steps can clear fees.

The table state is kept in the URL, so you can bookmark or share a tuned view and export it as CSV.

## Using it with a Gainium bot on Aster

**Join the beta.** Aster is in beta on Gainium Cloud. Join from Settings → Beta Programs, then Aster shows in the exchange list.

**Connect your wallet.** Aster connects without exchange API keys. You connect an EVM Web3 wallet, and Gainium sets up an API wallet that can trade but cannot withdraw. The API wallet expires after about a year and needs renewing, or the bots on it stop trading. One connection covers spot and perpetuals. Steps: [Connect to Aster](https://gainium.io/help/connect-to-aster).

**Choose Free or Regular.** The Free integration adds a builder fee of 0.045% on perpetuals trades and 0.07% on spot trades, and uses no bot credits. The Regular integration, for paid plans, adds no builder fee and uses credits from your plan. [Unlimited trading on Aster](https://gainium.io/help/unlimited-trading-aster) has the details.

**Start from a row.** Click Start a bot on a row to open that coin's tested bot setups, then pick Aster as the exchange.

**Match the bot to the row:**

- A falling coin suits a short DCA bot. [Reverse futures bot direction](https://gainium.io/help/reverse-futures-bot-direction) covers switching sides.
- A range suits a futures grid. [Grid spot vs futures](https://gainium.io/help/grid-spot-vs-futures) explains the difference in margin.

**Test first.** [Backtest](https://gainium.io/help/backtesting-trading-bots), then forward-test with [paper trading](https://gainium.io/help/paper-trading-forward-testing).

**When it fails:** a perp grid with leverage on a coin that breaks its range keeps adding to a losing side until margin runs short. Set a stop loss below the range, and check [open interest](https://gainium.io/market/open-interest) before shorting a crowded coin.

More on running bots on this venue: [Aster trading bot](https://gainium.io/aster).
