---
title: 'Kraken Crypto Screener: Most Volatile Coins on Kraken'
slug: kraken
description: 'Coins that trade on Kraken, sorted by 7-day volatility, with $10M or more traded in 24 hours. Free Kraken screener with a bot one click away.'
h1: Kraken crypto screener
question: Which coins on Kraken swing the most?
updated: '2026-12-02'
related: [binance, bybit, okx]
view:
  filters:
    - {column: exchanges, op: in, value: [kraken, krakenUsdm, krakenCoinm]}
    - {column: volume24h, op: gte, value: 10000000}
  sort: {column: volatility7d, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, volatility7d, sparkline7d]
faq:
  - q: Which coins are on the Kraken screener?
    a: 'Every coin with at least one Kraken market Gainium trades (spot, plus USD-margined and coin-margined futures) and at least $10M traded in 24 hours across all venues, sorted by 7-day volatility, widest swings first. You can change the filters, the sort and the columns in the table.'
  - q: Is the volume Kraken volume?
    a: No. The volume is the coin's 24-hour volume across the markets the coin data covers. Check the market on Kraken itself before you size a bot.
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume, volatility and the 24h and 7d changes come from CoinGecko through the coin data sync, about every 5 hours.'
  - q: Can I short these coins with a bot?
    a: 'Yes, on coins with a futures market on Kraken. Gainium runs DCA, grid and combo bots long or short on Kraken futures. Kraken futures need their own API key, created on the Kraken Futures platform, separate from the spot key.'
  - q: Why sort by volatility?
    a: 'Grid and DCA bots earn from price swinging back and forth. A coin with a wide 7-day range gives them more fills than a flat one, and more risk of a breakout through the range.'
---

This list is every coin with a Kraken market that Gainium trades and at least $10M traded in 24 hours, sorted by 7-day volatility, widest swings first. Kraken markets here means spot (`kraken`), USD-margined futures (`krakenUsdm`) and coin-margined futures (`krakenCoinm`). Traders use it to choose coins for grid and DCA bots on Kraken, and to see which of Kraken's coins move enough to keep a bot filling.

## What the list is for

Kraken lists fewer coins than the offshore venues, and its spot pairs are mostly quoted in USD and EUR. That changes what this list looks like. It is shorter than the [Binance list](https://gainium.io/crypto-screener/binance) or the [KuCoin list](https://gainium.io/crypto-screener/kucoin), and large coins make up more of it. The coins at the top are often the same ones you would find near the top of the all-venue list, minus the small tokens Kraken does not carry.

That makes it useful for two kinds of trader:

- Kraken spot traders who hold USD or EUR and want a grid or DCA bot on a coin that moves.
- Kraken futures traders who want to run long or short bots and need to know which coins swing enough to bother.

## How the filters were chosen

**Exchanges includes a Kraken market.** A coin passes if any of the three Kraken venue codes is in its exchanges column. Spot and futures are separate platforms on Kraken, with separate API keys. A coin with only a futures market passes the filter, but you cannot trade it from a spot connection, and the reverse.

**24h volume of $10M or more.** This removes coins with too little trading to fill bot orders. The floor counts volume on every market the coin data covers. Kraken's share of a coin's volume varies from coin to coin.

**Sort by 7-day volatility.** Bots that buy dips and sell rallies need price to move. The widest 7-day swings come first. Stablecoins and fiat-pegged tokens sort to the bottom, which matters on a venue where much of the trading is against USD and EUR.

## How to read the columns

- **Volatility 7d** is the width of the coin's 7-day range as a percentage. A coin at 12% swung through a band about an eighth of its price.
- **7d change** separates a range from a trend. A wide swing with a small net change is a range.
- **24h change** shows whether the move is still running.
- **24h volume** is the coin's total across venues, in USD.
- **Price** is in USD. If you trade a EUR pair on Kraken, the percentage columns still apply. The price level does not, so read the EUR chart before you set grid bounds.
- **Sparkline** shows the week's shape. A sawtooth suits a grid. One long slope does not.

## Reading a row: three examples

These numbers are hypothetical.

**A large coin in a range.** Say a row shows 7-day volatility of 11%, a 7d change of -1% and $900M in 24h volume. The sparkline crosses its midpoint four times. This coin ranged in a band about a ninth of its price, with deep volume. A spot grid on its USD or EUR pair can use narrow steps. With 11% of range, a step of 0.5% gives about 20 levels inside the band.

**A smaller coin trending down.** Say a row shows 7-day volatility of 28%, a 7d change of -22% and a 24h change of -6%. The volatility is a fall, not a range. A spot DCA bot would keep adding as it drops. If the coin has a `krakenUsdm` market, a short bot fits the direction better. Without a futures market, wait for the 7d change to flatten.

**A row that only passes on futures.** Say a row shows 7-day volatility of 35% and $14M in volume. Add the perp venues column and check Kraken itself: if the coin only has a Kraken futures market, a spot grid is not an option. You need the futures connection and margin in USD.

## Where the list misleads

- **Aggregated volume.** $14M across venues can be a few hundred thousand dollars on Kraken. Look at the Kraken order book for the pair you plan to trade.
- **USD vs EUR pairs.** The volume and price columns are in USD. A coin can be liquid against USD on Kraken and thin against EUR.
- **The 5-hour sync.** Volume, volatility and the change columns update about every 5 hours. Prices update about hourly. Treat the list as a shortlist, then open the chart.
- **New Kraken listings.** A coin newly added to Kraken may already have a long history elsewhere. The volatility is the coin's, not its Kraken pair's.
- **Event moves.** An unlock, a delisting notice or a new futures listing can widen a coin's range for a few days. The table records the move but not its reason.

## How to adapt the filters

- **Spot only.** Narrow the exchanges filter to `kraken` to see coins you can trade from a Kraken spot key.
- **Futures only.** Narrow it to `krakenUsdm` for USD-margined futures, where you can run short bots.
- **More coins.** Lower the minimum on 24h volume to $5M. Kraken's list is short, so this adds rows. Each added row needs a check of the Kraken book.
- **Larger coins.** Add a filter on market cap rank, for example top 100. This keeps Kraken's established listings.
- **Ranges.** Show the 7d change column and keep rows between -5% and +5%.
- **Active now.** Show volatility 1d. A coin with a high 7d figure and a low 1d figure has calmed down since the swing.

The table state is kept in the URL, so you can bookmark a tuned view, share it or export it as CSV.

## Using it with a Gainium bot on Kraken

**Two keys, two connections.** Kraken spot keys are created on Kraken Pro. Futures keys are created on the Kraken Futures platform. A spot key does not work for futures. If you want bots on both, add two exchange connections in Gainium.

Two Kraken-specific settings matter for bots:

- On the spot key, enable the WebSocket interface permission and set the custom nonce window to 2000000. With a nonce window of 0, Kraken can reject requests sent close together and temporarily lock the key, which pauses your bots.
- On the futures key, set General API to Full Access and Withdrawal API to No Access. Kraken Futures keys have no IP whitelist.

The full steps are in [Connect to Kraken](https://gainium.io/help/connect-to-kraken).

**Start from a row.** Click Start a bot on a row to open that coin's tested bot setups, then pick Kraken spot or Kraken futures as the exchange.

**Match the bot to the row:**

- A range on a large coin suits a spot grid with narrow steps. [Grid step](https://gainium.io/help/grid-step) shows how the step sets the number of fills.
- A trending coin with a `krakenUsdm` market suits a long or short DCA bot. [Reverse futures bot direction](https://gainium.io/help/reverse-futures-bot-direction) covers switching sides.
- Add a [trailing stop loss](https://gainium.io/help/trailing-stop-loss) on futures bots so a breakout through your range does not run against you unchecked.

**Test first.** [Backtest](https://gainium.io/help/backtesting-trading-bots) the setup, then forward-test it with [paper trading](https://gainium.io/help/paper-trading-forward-testing).

**Automate the screen.** An [automation](https://gainium.io/help/automations) can watch a Screener condition with up to 5 numeric filters and start a bot, notify you or set a global variable when it holds. Screener results refresh every 5 minutes. The condition has no exchange filter, so tie it to a bot you already set up on Kraken.

**When it fails:** Kraken's shorter list means fewer candidates, so in a quiet market the top rows may only show swings of a few percent. A grid with steps sized for a 20% range will barely fill there. Size the steps to the volatility you see, not the volatility you want.

More on running bots on this venue: [Kraken trading bot](https://gainium.io/kraken). For the market as a whole, see [market volatility](https://gainium.io/market/volatility) and [market breadth](https://gainium.io/market/breadth).
