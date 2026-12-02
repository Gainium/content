---
title: 'Hyperliquid Screener: Most Volatile Coins on Hyperliquid'
slug: hyperliquid
description: 'Coins that trade on Hyperliquid, sorted by 7-day volatility, with $10M or more traded in 24 hours. Free Hyperliquid screener with a bot one click away.'
h1: Hyperliquid crypto screener
question: Which coins on Hyperliquid swing the most?
updated: '2026-12-02'
related: [binance, bybit, okx]
view:
  filters:
    - {column: exchanges, op: in, value: [hyperliquid, hyperliquidLinear]}
    - {column: volume24h, op: gte, value: 10000000}
  sort: {column: volatility7d, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, volatility7d, sparkline7d]
faq:
  - q: Which coins are on the Hyperliquid screener?
    a: 'Every coin with at least one Hyperliquid market Gainium trades (perpetuals, plus a smaller spot market) and at least $10M traded in 24 hours across all venues, sorted by 7-day volatility, widest swings first. You can change the filters, the sort and the columns in the table.'
  - q: Is the volume Hyperliquid volume?
    a: No. The volume is the coin's 24-hour volume across the markets the coin data covers. Check the market on Hyperliquid itself before you size a bot.
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume, volatility and the 24h and 7d changes come from CoinGecko through the coin data sync, about every 5 hours.'
  - q: Can I short these coins with a bot?
    a: 'Yes, on coins with a perpetual market on Hyperliquid. Gainium runs DCA, grid and combo bots long or short on Hyperliquid perpetuals. Each Hyperliquid account holds one direction per coin, so a long and a short on the same coin need a sub-account.'
  - q: Why sort by volatility?
    a: 'Grid and DCA bots earn from price swinging back and forth. A coin with a wide 7-day range gives them more fills than a flat one, and more risk of a breakout through the range.'
---

This list is every coin with a Hyperliquid market that Gainium trades and at least $10M traded in 24 hours, sorted by 7-day volatility, widest swings first. Hyperliquid markets here means perpetuals (`hyperliquidLinear`) and the smaller spot market (`hyperliquid`). Traders use it to pick coins for long or short perp bots on Hyperliquid, settled in USDC.

## What the list is for

Hyperliquid is an on-chain order book, and most of its coins trade as perpetuals. That makes this list different from the spot-first venues. Nearly every row is a coin you can trade in either direction. A wide 7-day swing is a candidate for a long grid, a short grid or a DCA bot on either side, depending on the shape.

It suits traders who:

- Run perp bots with USDC as margin and want to know which coins move enough to fill a grid.
- Want a short candidate, a coin that fell through its range with volume behind it.
- Trade from a wallet rather than an exchange account, and want the same screening they would do on a centralised venue.

Compare it with the [futures list](https://gainium.io/crypto-screener/futures), which covers perpetuals on every venue, or the [Bybit list](https://gainium.io/crypto-screener/bybit) for a centralised venue with perps.

## How the filters were chosen

**Exchanges includes a Hyperliquid market.** A coin passes if `hyperliquid` or `hyperliquidLinear` is in its exchanges column. Most rows carry the perp code. Fewer have a spot market.

**24h volume of $10M or more.** This removes coins with too little trading to fill bot orders. The volume is summed across all the markets the coin data covers, centralised venues included. It is not Hyperliquid's own volume.

**Sort by 7-day volatility.** Perp bots, long or short, need price to move. The widest swings come first. With leverage, a wide swing is also a wider liquidation risk, so read the top rows with your margin in mind.

## How to read the columns

- **Volatility 7d** is the width of the coin's 7-day range as a percentage. On a perp with 5x leverage, a 20% range is a 100% swing on your margin.
- **7d change** tells you the direction. A large negative 7d change with high volatility is a short candidate. A flat 7d change is a range for a grid.
- **24h change** shows whether the move is still running today.
- **24h volume** is the coin's total across venues, in USD.
- **Sparkline** shows the week. Repeated highs and lows suit a grid. One slope suits a directional DCA bot.

Add the perp venues column. A coin listed on many perp venues usually has deeper liquidity and more arbitrage keeping its Hyperliquid price in line. A coin on one or two perp venues can drift.

## Reading a row: three examples

These numbers are hypothetical.

**A short candidate.** Say a row shows 7-day volatility of 30%, a 7d change of -24% and a 24h change of -5%, with $60M in volume. The coin fell through most of its range and is still falling. A short DCA bot on its perp adds to the short as price rises in bounces and takes profit on the next leg down. If the fall ends in a sharp squeeze, the short safety orders fill fast. Space them wider than the coin's daily volatility.

**A range for a neutral grid.** Say a row shows 7-day volatility of 16%, a 7d change of +1% and a sparkline with four touches of each edge. A grid across the band fills on both sides. Hyperliquid holds one direction per coin per account. If you want a long grid and a short grid on the same coin, the second needs a sub-account.

**A grid with a fee problem.** Say a row shows 7-day volatility of 9% and you plan a grid with 0.2% steps. Each round trip earns about 0.2% before fees. In Free User mode, Gainium adds a 0.045% builder fee on each side of a futures trade, on top of Hyperliquid's fees. That takes a large share of each step. Widen the steps or use Paid User mode, which has no builder fee.

## Where the list misleads

- **Aggregated volume.** A coin can pass on centralised-venue volume and be thinner on Hyperliquid. Look at the Hyperliquid book for the perp.
- **The 5-hour sync.** Volume, volatility and the change columns update about every 5 hours. Prices update about hourly. Perps move faster than that. Open the chart before you start a bot.
- **HIP-3 markets are not coins.** Hyperliquid also runs builder-deployed perpetuals on tokenized stocks, commodities and FX. This table is built from crypto coin data, so those markets may not appear here. You pick them in the bot's Hyperliquid symbol list instead. See [trading HIP-3 tokens](https://gainium.io/help/trading-hip-3-tokens-hyperliquid).
- **Funding.** A volatile perp can carry a high funding rate. The table does not show it. A short that pays funding every interval loses money while price stands still. Check [funding rates](https://gainium.io/market/funding-rates) for the coin.
- **New perp listings.** A coin newly listed as a Hyperliquid perp can have a wide early range that does not repeat.

## How to adapt the filters

- **Perps only.** Narrow the exchanges filter to `hyperliquidLinear`.
- **Spot only.** Narrow it to `hyperliquid` to see the smaller spot market, where bots trade long only.
- **Deeper coins.** Raise the minimum on 24h volume to $100M, or set a minimum on perp venues of 5 or more.
- **Shorts.** Show the 7d change column and keep rows below -10%. Sort by 24h change to see which are still falling.
- **Grids.** Keep 7d change between -5% and +5%, and set a minimum of 8% on volatility 7d so the steps can clear fees.
- **Near the high.** Show distance from ATH and set a maximum of -10% to drop coins close to their peak. A long grid started at a new high has no range below it yet.

The table state is kept in the URL, so you can bookmark or share a tuned view and export it as CSV.

## Using it with a Gainium bot on Hyperliquid

**Connect your wallet.** Hyperliquid connects without exchange API keys. The simplest route is a Web3 wallet such as MetaMask or WalletConnect. The other route is an API (agent) wallet: you pair your main wallet address with the agent wallet's private key. The agent wallet can trade but cannot withdraw. An agent wallet expires and needs renewing, or the bots on it stop trading. Hyperliquid uses USDC on Arbitrum. Steps: [Connect to Hyperliquid](https://gainium.io/help/connect-to-hyperliquid).

**Choose Free or Paid User mode.** Free User mode adds a builder fee of 0.045% on each side of a futures trade and 0.07% on spot sells, and uses no bot credits. Paid User mode adds no builder fee and uses credits from your plan. You cannot switch modes on an active connection. [Unlimited trading on Hyperliquid](https://gainium.io/help/unlimited-trading-hyperliquid) has the details.

**Start from a row.** Click Start a bot on a row to open that coin's tested bot setups, then pick Hyperliquid as the exchange.

**Match the bot to the row:**

- A falling coin suits a short DCA bot. [Reverse futures bot direction](https://gainium.io/help/reverse-futures-bot-direction) covers switching sides.
- A range suits a futures grid. [Grid spot vs futures](https://gainium.io/help/grid-spot-vs-futures) explains the difference in margin.
- For a long and a short together, use a [hedge bot](https://gainium.io/help/hedge-bots). It can pair a Hyperliquid spot long with a perp short on the main wallet. Two perp positions on the same coin need a sub-account, which connects through the API wallet method on paid plans.

**Test first.** [Backtest](https://gainium.io/help/backtesting-trading-bots), then forward-test with [paper trading](https://gainium.io/help/paper-trading-forward-testing).

**Automate the screen.** An [automation](https://gainium.io/help/automations) can watch a Screener condition with up to 5 numeric filters and start or stop a bot when it holds. Screener results refresh every 5 minutes. The condition has no exchange filter, so tie it to a bot already set up on Hyperliquid.

**When it fails:** a perp grid with leverage on a coin that breaks its range keeps adding to a losing side until margin runs short. Set a stop loss below the range, and check [open interest](https://gainium.io/market/open-interest) before shorting a crowded coin.

More on running bots on this venue: [Hyperliquid trading bot](https://gainium.io/hyperliquid).
