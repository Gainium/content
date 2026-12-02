---
title: 'Crypto Screener for Scalping: Liquid Coins That Move'
slug: scalping
description: 'Coins trading $20M or more in 24 hours that moved 3% or more over the last day, highest volume first. Free, filterable scalping list.'
h1: Crypto scalping screener
question: Which coins are liquid enough to scalp and still move?
updated: '2026-12-02'
related: [breakouts, volume-spikes, futures]
view:
  filters:
    - {column: volatility1d, op: gte, value: 3}
    - {column: volume24h, op: gte, value: 20000000}
  sort: {column: volume24h, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, volatility1d, sparkline7d]
faq:
  - q: What makes a coin fit for scalping on this list?
    a: 'Two things. It trades at least $20M in 24 hours, so orders fill near the quoted price. Its 1-day volatility is 3% or more, so there is range to take small profits from. Rows are sorted by volume, most liquid first.'
  - q: What is 1-day volatility?
    a: 'How far the price swung over the last day, as a percentage. A coin with 1-day volatility of 3% moved through about a 3% band.'
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume and volatility come from the coin data sync, about every 5 hours. That suits picking which coins to scalp, not timing single trades.'
  - q: Which timeframe should I scalp on?
    a: Most scalping bots run on 1-minute to 15-minute candles. The list picks the coin; the bot timeframe decides how often it trades.
  - q: Do fees matter more when scalping?
    a: 'Yes. A 0.3% target with a 0.1% fee on each side keeps a third of the gross. Check your exchange fee and set the take profit or grid step well above the round-trip cost.'
---

This list shows every coin that trades at least $20M in 24 hours and has a 1-day volatility of 3% or more, sorted by 24-hour volume with the most traded coin first. Scalpers use it to pick coins where orders fill close to the quoted price and the price still swings enough to pay for many small take-profits.

## What the list is for

Scalping means many small trades, each aiming for a fraction of a percent. Two things decide whether that works on a coin. The first is cost per trade: fees, spread and slippage. The second is room to move: a coin that stays inside a 1% band all day leaves nothing after costs.

The two filters target those two things. Volume keeps costs down. Volatility keeps the range wide enough. The sort puts the cheapest coins to trade at the top.

The list picks coins. It does not time trades. Its fields update every few hours, while a scalping bot acts on 1-minute to 15-minute candles. Use the list to decide which pairs your bot runs on, then let the bot's own conditions decide when it trades.

## How the filters were chosen

**24h volume of $20M or more.** Volume is a rough proxy for order-book depth. On a coin trading $20M a day, a bot order of a few hundred dollars meets resting orders near the best price. On a coin trading $500K, the same order can move through several price levels. The $20M floor removes most small caps and leaves a few hundred coins at most.

**1-day volatility of 3% or more.** This removes coins that barely move: stablecoins, wrapped tokens that track another coin, and large caps on a quiet day. Below 3%, a grid with steps wide enough to clear fees fills only a few times a day.

**Sort by 24h volume, descending.** The top rows are the most liquid. As you scroll down, costs per trade rise and the list mixes in more mid caps.

The filters do not cap volatility. A coin swinging 25% in a day passes too. That is a different trade, and the pitfalls section covers it.

## How to read the columns

The default columns are symbol, name, price, 24h change, 7d change, 24h volume, 1-day volatility and the 7-day sparkline.

- **Volatility 1d** is how far the price swung over the last day, in percent. Read it as the width of the band your bot works in. At 3%, steps of 0.3% to 0.5% fit several times inside the band. At 10%, steps of 1% or more make sense.
- **24h volume** is the coin's volume in USD, summed across the markets the coin data covers. It is the sort key and your best guess at how easily an order fills.
- **24h change** tells you whether the swing was a range or a trend. Volatility of 6% with a 24h change of +0.5% means price went up and came back. Volatility of 6% with a 24h change of +5.8% means price went one way.
- **7d change and the sparkline** show whether the coin is trending over the week. A sideways sparkline is what a scalping grid wants.

Prices refresh about hourly. Volume, volatility and the change fields come from CoinGecko through the coin data sync, about every 5 hours.

## Reading a row: three examples

All numbers below are hypothetical.

**A ranging large cap.** Say a row shows $900M of 24h volume, 1-day volatility of 4%, 24h change of -0.3% and a flat sparkline. Price swung through a 4% band and ended where it started. This is the textbook scalping row. A grid with 0.4% steps across that band has about ten levels, and each round trip clears a 0.2% fee with room left.

**A trending mid cap.** Say a row shows $45M of volume, volatility of 9% and a 24h change of +8.5%. Almost the whole swing was in one direction. A grid placed across yesterday's range would have sold all its coins on the way up and then sat idle above its top. For a coin like this, a trend-following setup fits better than a range grid, or wait for the move to stall.

**A volatile coin near the floor.** Say a row shows $21M of volume and volatility of 18%. It just clears the volume floor and swings hard. Orders fill, but slippage on market orders is higher than at the top of the list. An 18% band also means a grid's range can be left behind in a few hours. Use wider steps and a range wide enough to cover the swing, or skip it.

## When the list misleads

- **Volatility is backward-looking.** It measures the swing that already happened. A coin that moved 8% on news can return to 2% the next day.
- **Aggregated volume.** The $20M is summed across many markets. Your exchange may carry a small share of it. Check the order book on the venue your bot uses, or open the [exchange-specific lists](https://gainium.io/crypto-screener/binance).
- **Data lag.** Volume and volatility update about every 5 hours. A coin that went quiet since the last sync still shows yesterday's swing.
- **Event-driven spikes.** A listing, a campaign or an unlock can lift both volume and volatility for a day. The coin passes both filters, then falls back below them. A grid set on that day's range is too wide for the days after.
- **Fees.** On a 0.3% target with a 0.1% fee on each side, two thirds of the gross go to fees. Volume does not lower your fee tier.

## How to adapt the filters

- **Raise the minimum on 24h volume** to $100M to keep only the deepest markets. Use it if your orders are large or you scalp with market orders.
- **Raise the minimum on volatility 1d** to 5% if your fee per side is above 0.1%. Wider swings make room for wider steps.
- **Add a maximum on volatility 1d** of 8% to drop coins that are trending or reacting to news.
- **Add a filter on 24h change** between -2% and +2%, or show the absolute 24h change column and keep it small. That favours coins that swung and came back, which suits a range grid.
- **Show volatility 7d.** If 1d volatility is far above 7d volatility, today was unusual. If they are close, the swing is normal for that coin.
- **Show perp venues** if you scalp on futures. The [futures screener](https://gainium.io/crypto-screener/futures) lists coins by futures availability.

For coins whose volume just jumped, use [volume spikes](https://gainium.io/crypto-screener/volume-spikes). For range breaks, use [breakouts](https://gainium.io/crypto-screener/breakouts).

## How to use it with a Gainium bot

**Start a bot from a row.** Click **Start a bot** on a row to open that coin's tested bot setups. Open in the screener to see the coin in the app's screener with every column.

**Grid bot.** A grid bot places buy and sell orders at fixed steps across a price range and trades every time price crosses a level. Set the range from the coin's recent band. Set the step above your round-trip fee: with 0.1% per side, a 0.2% step only breaks even. The [grid step](https://gainium.io/help/grid-step) article covers spacing, and [out of range](https://gainium.io/help/what-happens-when-the-price-is-out-of-range) covers what happens when price leaves the band.

**Short-timeframe DCA bot.** A DCA bot with a small take profit and an indicator start condition on 1-minute to 15-minute candles is another scalping setup. [ATR](https://gainium.io/indicators/atr) helps size the take profit to the coin's normal bar size. [Bollinger Band width](https://gainium.io/indicators/bbw) shows when the range is tightening before a move.

**Multi-coin bots.** A multi-coin bot can use the [volume filter](https://gainium.io/help/volume-filter) to trade only the top N coins by volume. That keeps it on liquid pairs as the ranking changes.

**Automate the pick.** An [automation](https://gainium.io/help/automations) can watch a screener condition, for example volume above $20M and volatility above 3% for one coin, and start or stop a bot when it holds or stops holding. That stops a grid when the coin goes quiet.

Run a [backtest](https://gainium.io/help/backtesting-trading-bots) on short candles first, with your real fee entered.

**When it fails:** on a strong trend day a range scalper sells everything on the way up, or fills every buy on the way down, and stops trading until price comes back.
