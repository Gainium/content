---
title: 'Top Crypto Losers Today: Biggest 24h Price Drop'
slug: top-losers
description: 'The coins with the biggest 24-hour price fall among coins trading $1M or more. Free list with volume, 7-day change and a one-click bot.'
h1: Top crypto losers
question: Which coins fell the most in the last 24 hours?
updated: '2026-12-02'
related: [top-gainers, unusual-moves, volume-spikes]
view:
  filters:
    - {column: volume24h, op: gte, value: 1000000}
  sort: {column: change24h, desc: false}
  columns: [symbol, name, price, change24h, change7d, volume24h, volumeChange24h, sparkline7d]
faq:
  - q: How are the top losers chosen?
    a: 'Every coin with at least $1M traded in 24 hours is ranked by its 24-hour price change, lowest first. The table shows every coin that passes the filter, biggest fall at the top.'
  - q: How fresh is the list?
    a: 'Prices refresh about hourly. The 24h and 7d changes and volume come from the coin data sync, about every 5 hours.'
  - q: Is a big loser a buying opportunity?
    a: 'Not by itself. A drop on heavy volume after news can keep going for days. The page shows what happened, not what comes next.'
  - q: Why does a coin fall 30% with volume down?
    a: Few buyers were there to absorb sellers. A fall on shrinking volume often comes from thin order books rather than a wave of selling.
  - q: How do bots handle a falling coin?
    a: 'A DCA bot averages down with safety orders at set distances. On a coin that keeps falling it fills every order and ties up the whole budget, so size the safety orders for the drop you see here.'
---

This list shows every coin with at least $1M traded in 24 hours, sorted by 24-hour price change with the biggest fall at the top. Traders use it to see where selling is heaviest, to pick coins for averaging-down or short setups, and to check whether a coin they hold is falling alone or with the market.

## What the list is for

A falling coin raises two questions. Is the selling over, and was it about this coin or about the whole market? The list answers neither by itself. It puts the candidates in one place, with the numbers you need to start answering.

Three kinds of trader use it:

- **Dip buyers** look for coins that fell hard and may bounce. They run DCA bots that buy in steps as price falls.
- **Short traders** look for coins that keep falling on rising volume. They need a futures market for the coin, which the [futures screener](https://gainium.io/crypto-screener/futures) lists.
- **Holders** check whether a coin in their portfolio is on the list, and how far down it sits.

It is the [top gainers](https://gainium.io/crypto-screener/top-gainers) list sorted the other way. Open both and compare their lengths. When the losers list has many rows below -10% and the gainers list has few above +10%, the selling is broad. The [market breadth](https://gainium.io/market/breadth) page measures that directly.

## How the filter was chosen

There is one filter: 24-hour volume of $1M or more. The sort does the rest.

The $1M floor removes the long tail of coins that barely trade. On those, a single market sell can move the price 20% or more, and the move says nothing about the coin. A coin trading $1M a day still has enough buyers and sellers that a large fall needed real selling.

The floor is low on purpose. It keeps small caps that fell hard, because those are often the coins dip buyers want. If you only want coins a bot can trade in size, raise it. The section on adapting the filters below gives numbers.

There is no market-cap filter and no category filter. Stablecoins rarely appear, because their 24h change sits near zero. A stablecoin that loses its peg will show up here, and that row deserves a different reading from every other one.

## How to read the columns

The default columns are symbol, name, price, 24h change, 7d change, 24h volume, 24h volume change and the 7-day sparkline.

- **24h change** is the sort key. It is the price change over 24 hours, in percent. The first row has the most negative value.
- **7d change** tells you whether the day is part of a longer slide. A coin at -12% today and -30% over 7 days has been falling all week. A coin at -12% today and +5% over 7 days gave back part of a recent rise.
- **24h volume** is the coin's volume in USD, summed across the markets the coin data covers. It is not the volume on one exchange.
- **24h volume change** compares this 24 hours with the previous 24. It is the column that separates heavy selling from thin markets.
- **Sparkline** shows the 7-day path. A straight line down reads differently from a flat week with one cliff at the end.

Prices refresh about hourly. The 24h and 7d changes, volume and volume change come from CoinGecko through the coin data sync, about every 5 hours. A row can therefore show a price from this hour beside a change computed some hours earlier.

## Reading a row: three examples

All numbers below are hypothetical.

**A fall on heavy volume.** Say a row shows -22% in 24 hours, -25% over 7 days and volume up 380%. Most of the week's loss came in one day, and roughly five times the usual volume changed hands. Many holders sold at once. That pattern often follows news, a token unlock or an exchange delisting notice. Selling of that size can continue for days. A DCA bot that starts here needs room for a second leg down.

**A fall on shrinking volume.** Say a row shows -15% in 24 hours with volume down 40%. Fewer people traded than the day before, yet price fell 15%. Buyers stepped away and a few sellers moved the price through a thin order book. This kind of fall can reverse quickly when buyers return. It can also keep drifting, because nothing is there to stop it. Check the sparkline: a coin that has drifted down all week on low volume is losing interest, not crashing.

**A fall after a rise.** Say a row shows -18% in 24 hours, +40% over 7 days and volume up 60%. The coin is still well above where it started the week. This is profit-taking after a run, and it often sits on the top gainers list for 7d at the same time. Buying it is buying a pullback in an uptrend, a different bet from buying a coin that is down across every timeframe.

## When the list misleads

- **Thin previous-day volume.** Volume change is a ratio. If the previous 24 hours were very quiet, a normal day shows as +300%. Read the volume in dollars beside the percentage.
- **Aggregated volume.** The $1M is summed across many markets. On the exchange you trade, the coin may do a small part of that. A bot on that exchange sees a thinner book than the column suggests.
- **Data lag.** The change fields update about every 5 hours. A coin that fell 20% and recovered 15% since the last sync still shows the full fall. Open the coin's chart before acting on a row.
- **Unlocks and supply events.** A scheduled token unlock can put a coin on this list with no change in the project. The list does not know why a coin fell.
- **Depegs.** A stablecoin at -3% is a larger event than an altcoin at -30%. Do not run a dip-buying bot on it.
- **New listings.** A coin listed in the last day or two often falls from its opening price. Its 7d change may be empty or based on a few hours.

## How to adapt the filters

The table keeps your changes in the URL, so you can save or share a version.

- **Raise the minimum on 24h volume** to $10M or $20M to keep only coins a bot can enter and exit without moving the price. The list gets shorter and drops most small caps.
- **Add a filter on 24h volume change** of 100% or more to keep only falls on heavy volume. That leaves the capitulation-style moves and removes the thin-market drifts.
- **Show the 30d change column** and sort by it to find coins in a long decline rather than a one-day drop.
- **Show distance from all-time high.** A coin at -90% from its high falling another 15% is a different risk from a coin at -10% from its high.
- **Show volatility 7d** to see how far the coin normally swings. A 12% fall on a coin with 7-day volatility of 15% is routine. The same fall at 3% volatility is unusual.
- **Add a market cap rank filter** of 1 to 100 if you only want large caps.

For a list that catches large moves in both directions, use [unusual moves](https://gainium.io/crypto-screener/unusual-moves).

## How to use it with a Gainium bot

**Start a bot from a row.** Click **Start a bot** on any row to open that coin's tested bot setups. Open in the screener to see the coin with every column the app's screener has.

**Buying the dip with a DCA bot.** A DCA bot places a base order and then safety orders at set distances below it. On a coin from this list, the danger is a fall that keeps going and fills every safety order. Size the ladder for the moves you see here: if rows near the top show -20% to -30% in a day, a ladder that ends 15% below entry runs out of orders. Add an [RSI](https://gainium.io/indicators/rsi) start condition so the first order waits for the selling to slow. The [DCA bot walkthrough](https://gainium.io/help/dca-bot-set-up-walkthrough) covers the settings.

**Shorting the weakness.** On a futures exchange, a short DCA bot sells into bounces and takes profit lower. Pick coins from this list that also appear on the futures list and still show rising volume.

**Automate the scan.** An [automation](https://gainium.io/help/automations) can use a screener condition with up to 5 numeric filters, for example 24h price change below -15% and volume above $5M. Choose "coin matches" to act on one coin, or "at least N coins match" to react to a broad sell-off. Actions include starting a bot, starting a deal and sending a Telegram or email notice. Screener results in automations refresh every 5 minutes, but the change fields behind them still come from the 5-hour sync.

Test the setup first with [paper trading](https://gainium.io/help/paper-trading-forward-testing), or run a [backtest](https://gainium.io/help/backtesting-trading-bots) over a period that includes a sharp fall.

**When it fails:** a dip-buying bot on a coin that is being delisted, depegging or dumped by its own treasury fills its whole ladder and holds a coin with no buyers.
