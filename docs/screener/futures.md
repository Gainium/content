---
title: 'Crypto Futures Screener: Coins With Perpetuals'
slug: futures
description: 'Coins with a perpetual or futures market on Binance, Bybit, OKX, Bitget, KuCoin, Kraken or Hyperliquid, most traded first. Free list with a one-click bot.'
h1: Crypto futures screener
question: 'Which coins can I trade as perpetual futures, and where?'
updated: '2026-12-02'
related: [scalping, volume-spikes, unusual-moves]
view:
  filters:
    - {column: exchanges, op: in, value: [binanceUsdm, binanceCoinm, bybitLinear, bybitInverse, okxLinear, okxInverse, bitgetUsdm, bitgetCoinm, kucoinLinear, kucoinInverse, krakenUsdm, krakenCoinm, hyperliquidLinear]}
    - {column: volatility7d, op: gte, value: 1}
  sort: {column: volume24h, desc: true}
  columns: [symbol, name, price, change24h, change7d, volume24h, perpVenues, sparkline7d]
faq:
  - q: Which coins are on this list?
    a: 'Coins with at least one perpetual or futures market on a venue Gainium trades: Binance, Bybit, OKX, Bitget, KuCoin, Kraken or Hyperliquid. Coins with a 7-day volatility under 1%, mostly stablecoins, are left out. Rows are sorted by 24-hour volume.'
  - q: What does the perp venues column mean?
    a: 'How many futures markets list the coin across those venues, counting USDT-margined and coin-margined contracts separately. A coin with a high count can be traded on several exchanges with similar rules.'
  - q: Is the volume futures volume?
    a: 'No. The volume is the coin''s 24-hour volume across the markets the coin data covers, mostly spot. It ranks coins by how much they trade overall.'
  - q: How fresh is the data?
    a: 'Prices refresh about hourly. Volume and the 24h and 7d changes come from the coin data sync, about every 5 hours. The venue list updates with the same sync.'
  - q: Where are funding rates and open interest?
    a: 'On the funding rates and open interest pages, which compare venues. This page lists coins.'
---

This list shows every coin with at least one perpetual or futures market on Binance, Bybit, OKX, Bitget, KuCoin, Kraken or Hyperliquid, and a 7-day volatility of 1% or more, sorted by 24-hour volume with the most traded coin first. Traders use it to find out which coins they can trade long or short with a futures bot, and on how many venues.

## What the list is for

A futures bot needs a futures market. Many coins only trade spot, and a short bot on them is impossible. This list answers the first question a futures trader asks about a coin: can I trade it as a contract, and where?

It helps when you:

- want to short a coin you saw on [top losers](https://gainium.io/crypto-screener/top-losers) and need to know if a contract exists;
- pick coins for a futures grid or DCA bot and want the most traded ones first;
- compare how widely a coin is listed for futures before choosing an exchange.

The list does not show funding rates or open interest. You find them on the [funding rates](https://gainium.io/market/funding-rates) and [open interest](https://gainium.io/market/open-interest) pages, which compare venues for the same coin.

## How the filters were chosen

**Exchanges include at least one futures market.** The filter checks the coin's venue list for any of these market codes:

| Venue | Market codes in the filter |
| --- | --- |
| Binance | binanceUsdm, binanceCoinm |
| Bybit | bybitLinear, bybitInverse |
| OKX | okxLinear, okxInverse |
| Bitget | bitgetUsdm, bitgetCoinm |
| KuCoin | kucoinLinear, kucoinInverse |
| Kraken | krakenUsdm, krakenCoinm |
| Hyperliquid | hyperliquidLinear |

Linear and USDⓈ-M markets settle in a stablecoin. Inverse and COIN-M markets settle in the coin itself. Coinbase is not in the filter, so a coin that only has a Coinbase listing does not appear. One futures market on any listed venue is enough.

**Volatility 7d of 1% or more.** This removes stablecoins and other coins that do not move. Some stablecoins have futures listings, and they would otherwise sit near the top by volume.

**Sort by 24h volume, descending.** The top rows are the most traded coins overall. Coins with deep markets usually also have the deepest futures books.

## How to read the columns

The default columns are symbol, name, price, 24h change, 7d change, 24h volume, perp venues and the 7-day sparkline.

- **Perp venues** counts the futures markets that list the coin across the venues above. USDT-margined and coin-margined contracts count separately, so one exchange can add two.
- **24h volume** is the coin's 24-hour volume in USD, summed across the markets the coin data covers. Most of it is spot. It is not futures volume and not open interest.
- **24h change and 7d change** are price changes in percent. On futures, multiply them by your leverage to see what they do to your margin.
- **Sparkline** shows the 7-day path.

Prices refresh about hourly. Volume, the change fields and the venue list come from the coin data sync, about every 5 hours. A contract listed since the last sync can be missing from the row.

## Reading a row: three examples

All numbers below are hypothetical.

**A widely listed large cap.** Say a row shows $2B of volume, perp venues of 12 and a 7d change of +3%. Almost every venue lists it, often in both margin types. You can choose the exchange by fees or by the account you already have. With many venues, traders can move to whichever contract is cheaper to hold. Still check the funding rates page before holding for days.

**A single-venue coin.** Say a row shows $30M of volume and perp venues of 1. Only one exchange lists a contract. Your bot must run on that exchange. Funding on a contract with one venue can stay far from zero for a long time, because traders cannot move between venues to even it out. Open interest is also likely small, so a large position moves the price.

**A coin moving hard.** Say a row shows +25% in 24 hours and perp venues of 5. At 5x leverage, a 25% move is 125% of the margin, enough to liquidate a short opened at the start of the move. A short bot here needs low leverage, a stop loss, or a start condition that waits for the move to slow.

## When the list misleads

- **Spot volume, not futures volume.** A coin can rank high on spot volume and still have a thin futures book. Check the order book on your exchange before sizing.
- **Count, not quality.** Perp venues counts listings. Five thin contracts are not better than one deep one.
- **Data lag.** New contracts and delistings reach the list with the 5-hour sync. If a coin's count drops, check the exchange's announcements before your bot's next deal.
- **Venue support differs by account.** Kraken runs futures on a separate platform with its own API key. The [Kraken connection guide](https://gainium.io/help/connect-to-kraken) covers both. A coin with a Kraken contract needs that second connection.
- **Position mode.** Hyperliquid and Kraken Futures hold one position per pair per account. A long bot and a short bot on the same pair there cancel each other out unless they sit on separate accounts.
- **Leverage hides in percentages.** Every percentage on this page is unleveraged.

## How to adapt the filters

- **Edit the exchanges filter** to keep only your venue's codes. For example, keep bybitLinear alone to see coins with a Bybit USDT contract. The [Bybit](https://gainium.io/crypto-screener/bybit) and [Hyperliquid](https://gainium.io/crypto-screener/hyperliquid) lists do this per venue, for spot and futures together.
- **Sort by perp venues** to see the most widely listed coins first.
- **Raise the minimum on 24h volume** to $50M to drop coins whose futures books are likely thin.
- **Raise the minimum on volatility 7d** to 5% or more if you want coins with room for a futures grid. Lower it back to 1% to see quiet large caps.
- **Show volatility 1d** next to your leverage. A 1-day volatility of 8% at 10x leverage spans 80% of margin.
- **Show distance from all-time high** to separate coins in price discovery from coins in a long decline.

For liquid coins with a daily swing, the [scalping screener](https://gainium.io/crypto-screener/scalping) uses a $20M volume floor and a volatility minimum.

## How to use it with a Gainium bot

**Start a bot from a row.** Click **Start a bot** on a row to open that coin's tested bot setups. Open in the screener to see the coin in the app's screener.

**Pick the exchange and the margin type.** Gainium runs DCA, grid and combo bots on futures. Whether a bot is spot or futures depends on the exchange account you pick. On a futures account the form adds direction, margin type and leverage. The [spot vs futures grid](https://gainium.io/help/grid-spot-vs-futures) article covers the differences, including funding.

**Long or short.** A short DCA bot sells into rises and adds as price climbs, then takes profit lower. A futures DCA or combo bot can be [reversed](https://gainium.io/help/reverse-futures-bot-direction) from long to short on the same bot. Reverse closes open deals at market first.

**Both sides at once.** A [hedge bot](https://gainium.io/help/hedge-bots) runs a long and a short leg on the same pair. On a single account, the exchange must be in hedge mode. On Hyperliquid, put the second leg on a [sub-account](https://gainium.io/help/connect-to-hyperliquid).

**Protect the margin.** A [trailing stop loss](https://gainium.io/help/trailing-stop-loss) follows price and limits how much of a move you give back. Keep leverage low on coins with a high 1-day volatility.

Test with [paper trading](https://gainium.io/help/paper-trading-forward-testing) on futures before you add real margin.

**When it fails:** a short bot on a coin with one futures venue and a small float can be squeezed. Price rises fast, funding turns against the short, and the bot adds to a losing position until margin runs out.
