---
id: 1064
name: Trailing orders for base orders, DCA, take profit and stop loss
slug: trailing-orders
description: >-
  How the Trailing switch in a bot's order execution settings works: trailing
  base orders, DCA orders and Add funds wait for price to turn before buying,
  trailing take profit, stop loss and Reduce funds close when price turns back,
  and combo bots trail the take profit on the deal's net profit.
createdAt: '2026-12-10T00:00:00.000Z'
updatedAt: '2026-12-10T00:00:00.000Z'
publishedAt: '2026-12-10T00:00:00.000Z'
locale: en
categories:
  - trading-bots
  - combo-bots
difficulty: intermediate
tags:
  - beta
  - profit
  - stop-loss
tldr: >-
  Trailing decides when an order is sent; the execution mode decides how. With
  Trailing on, a long base order or DCA order is not sent when the deal starts
  or the level is reached: the bot follows price down and buys when it rises by
  the trailing distance from the lowest price. A trailing take profit follows
  price up once the target is reached and closes when it falls back by the
  distance. Combo bots trail the take profit on the deal's net profit %, and the
  grid keeps trading until it fires. Trailing entries are in beta.
faq:
  - title: Does a trailing order sit on the exchange?
    details: >-
      No. The bot watches the price and sends the order when price turns back
      by the trailing distance. Nothing rests on the exchange and no balance is
      locked while it trails.
  - title: Why is Limit missing when Trailing is on?
    details: >-
      A trailing order is sent at the moment price turns, so there is no price
      to rest at in advance. You can choose Market, Chasing limit or Split
      order, depending on the setting.
  - title: Can a trailing entry wait forever?
    details: >-
      A trailing base order waits until price turns or until the Give up after
      time runs out. Set Give up after to 0 for no limit. When time runs out the
      bot either cancels the deal or buys at market, as you choose.
  - title: Can a combo bot trail its base order or DCA orders?
    details: >-
      No. Combo bots trail only the take profit, on the deal's net profit %.
      The base order, DCA orders, stop loss, Add funds and Reduce funds of a
      combo bot don't trail.
  - title: Do backtests include trailing?
    details: >-
      Yes. Backtests simulate trailing base orders, DCA orders, take profit,
      stop loss and the combo take profit. A trail that fires fills at its
      trigger price plus the usual slippage and fees. Add funds and Reduce
      funds are manual actions, so they are not simulated.
---

Trailing makes a bot wait for price to turn before it sends an order. It decides **when** the order goes out; the [execution mode](https://gainium.io/help/order-execution) decides **how** (Market, Chasing limit or Split order).

Use it on entries to buy closer to the bottom of a drop, and on exits to stay in a move longer than your fixed target.

**Beta:** trailing base orders, DCA orders, Add funds, Reduce funds and the combo take profit are in beta on Gainium Cloud. The beta group can trade them live. Anyone else can join from [**Settings → Beta Programs**](https://app.gainium.io/settings/beta-programs): open the **Trailing orders** card and click **Join beta**. Self-serve testers can use them in paper trading only. The trailing take profit and trailing stop loss of a DCA bot are not part of the beta: every account has them.

## Where to find it

The **Trailing** switch sits in the execution block at the end of the Strategy (base order), DCA, Take Profit and Stop Loss sections of the bot form, under the Market / Chasing limit / Split order tabs. The **Add funds** and **Reduce funds** dialogs of a DCA deal have the same switch.

Turn it on and set **Trailing distance**, from 0.1% to 10%. The default is 1%. The **How will it work?** panel under it describes what your exact settings will do.

![Base order execution with Trailing on, a 1% trailing distance and a 4 hour Give up after](https://content.gainium.io/images/content/help/trailing-orders__base-order.webp)

## The rule

Every trailing order follows the same rule:

1. From its start point the bot tracks the best price reached: the lowest price for a buy, the highest for a sell.
2. A trigger price follows it at the trailing distance and never moves back.
3. When price turns back to the trigger price, the order is sent with the mode you chose.

| Side | Best price | Trigger price | Fires when |
|---|---|---|---|
| Buy (long entry, long DCA, Add funds on a long; short take profit, stop loss, Reduce funds) | Lowest price since the start | Lowest × (1 + distance) | Price rises to the trigger |
| Sell (short entry, short DCA, Add funds on a short; long take profit, stop loss, Reduce funds) | Highest price since the start | Highest × (1 − distance) | Price falls to the trigger |

The trigger is watched by the bot, not placed on the exchange. The order is sent when it fires, so the fill can differ from the trigger price by the usual slippage.

## Trailing entries: base order, DCA orders, Add funds

### Base order

When a deal is due to start, the bot doesn't buy. It starts trailing from the current price and sends the base order when price turns.

Example, long, trailing distance 1%:

1. A deal is due to start at 100.00. The trigger is 101.00.
2. Price falls to 95.00. The trigger follows it down to 95.95.
3. Price rises to 95.95. The base order is sent.

You buy at about 95.95 instead of 100.00, 4% lower. If price had risen straight from 100.00 to 101.00, the order would have been sent at 101.00, 1% higher than buying at once.

Things to know:

- **Give up after** sets how long the bot keeps trailing, in hours (up to 168). 0 means no limit. When time runs out, **When time runs out** decides: **Cancel the deal** (the bot looks for its next deal as usual) or **Send at market**.
- Nothing is locked while the bot trails, and a trailing entry doesn't count toward max open deals. When it fires, the bot checks balance, max deals, pair filters and cooldowns again, as for any deal start. If a check fails, the entry is dropped and the bot shows the same message as for a refused start.
- One trailing entry per pair. A second start signal for the same pair while one trails is ignored.
- Stopping the bot, or removing the pair, drops its trailing entries. A restart of a running bot resumes them where they were.
- Modes while trailing: Market, Chasing limit or Split order.

### DCA orders

With Trailing on, DCA orders are **not placed on the exchange in advance**. Nothing rests in the order book and no balance is locked for them.

When price reaches a DCA level, the deal starts trailing. Every further level that price passes during the wait joins it. When the trail fires, all waiting levels are sent together, each at its planned size, with Market or Chasing limit.

Example, long, DCA levels at 98.00 and 96.00, trailing distance 1%:

1. Price reaches 98.00. The deal starts trailing; the trigger is 98.98.
2. Price keeps falling through 96.00 to 95.00. The 96.00 level joins the wait; the trigger is now 95.95.
3. Price rises to 95.95. Both DCA orders are sent at their planned sizes.

The number of DCA orders stays as planned, but each one can fill past its own level: here both fill near 95.95. A DCA wait has no time limit. It ends when price turns or the deal closes. Max DCA orders, DCA cooldowns and budget checks apply when the orders are sent.

Turning Trailing on for a running bot cancels the DCA orders resting on its open deals; those levels then follow the trail. Turning it off places the ladder again.

### Add funds

In the **Add funds** dialog of a DCA deal, Trailing works like a trailing base order. Without a trigger price it starts when you confirm. With a trigger price, it starts when price reaches that price. **Give up after** counts from the start of the trail. Modes: Market, Chasing limit or Split order. See [Add funds to deals](https://gainium.io/help/add-funds-to-deals).

## Trailing exits: take profit, stop loss, Reduce funds

### Take profit

With Trailing on, reaching the take profit doesn't close the deal. The bot follows price in your favour and closes when it turns back by the trailing distance.

Example, long, average price 100.00, take profit 3%, trailing distance 1%:

1. Price reaches the take profit at 103.00. The trail arms; the trigger is 101.97.
2. Price climbs to 106.00. The trigger follows it up to 104.94.
3. Price falls to 104.94. The deal closes.

You close at about +4.9% instead of +3%. Had price turned right after 103.00, the deal would have closed at 101.97, about +2%.

A trailing take profit never closes below break-even. If price falls back to the average price before the trail fires, the trail resets and the take profit waits to be reached again. The same holds after it fires. If a Chasing limit close hasn't filled yet when price falls back below break-even, the bot cancels it instead of sending it at market. If the exchange refuses the close (for example, not enough balance), the trail is cleared. In both cases the deal's orders are placed again and the trailing take profit waits for the take profit price again, also after a restart. A bot message tells you when this happens. Trailing is offered for a take profit with one target and type Percentage. Modes: Market, Chasing limit or Split order. More on the setting: [Trailing take profit](https://gainium.io/help/trailing-take-profit).

![Take profit execution with Trailing on and a 1% trailing distance](https://content.gainium.io/images/content/help/trailing-orders__take-profit.webp)

### Stop loss

A trailing stop starts when the deal opens. It follows the best price at your stop loss distance, so there is no separate trailing distance: change the stop loss % instead. When price turns back to the stop, the deal closes with Market, Chasing limit or Split order. More on the setting: [Trailing stop loss](https://gainium.io/help/trailing-stop-loss).

- It needs one stop loss target. With [several targets](https://gainium.io/help/multiple-stop-loss-targets) the switch is locked.
- It is locked while [Move stop loss](https://gainium.io/help/move-stop-loss) is on: both move the same stop. Turn Move stop loss off to use it.
- While trailing stop loss or Move stop loss is on, **Base Stop Loss On** is locked to the average price.

### Reduce funds

In the **Reduce funds** dialog, Trailing follows price in your favour and withdraws when it turns back, with Market or Chasing limit. **Give up after** works as for Add funds. See [Reduce funds](https://gainium.io/help/reduce-funds).

## Combo bots: trailing take profit on net profit

A combo bot's take profit is a target on the deal's **net profit %**: realized grid profit, fees and funding included. So its trail follows that profit, not the price.

1. When net profit reaches the take profit %, the trail arms. Nothing closes, and **the grid keeps trading as normal**.
2. The bot tracks the highest net profit reached. Grid fills during the trail count.
3. When net profit falls by the trailing distance from that peak, the bot cancels the grid and closes the deal with Market or Chasing limit.

Example: take profit 3%, trailing distance 1%. Net profit reaches 3% and the trail arms. It climbs to 4.5%. When it falls to 3.5%, the deal closes. The distance is in percentage points of net profit, not a percentage of price.

The trailing distance goes from 0.1 to 250 points, and a global variable can set it. Net profit on a leveraged deal moves faster than price: at 20x, a 1% price move is about 20 points of profit. So a 40-point trail on a 20x deal gives price about 2% of room to pull back from the peak.

If net profit falls to 0 or below before the trail fires, the trail resets and the take profit waits to be reached again.

Combo bots trail only the take profit. The base order, DCA orders, stop loss, Add funds and Reduce funds of a combo bot don't trail; the [minigrids](https://gainium.io/help/minigrids-dca) do the averaging.

![Combo bot take profit execution with Trailing on: the deal trails its net profit while the grid keeps trading](https://content.gainium.io/images/content/help/trailing-orders__combo-take-profit.webp)

## Close by timer wins

If a deal's **Close by timer** falls due while its trailing take profit or trailing stop loss is armed, the deal closes then. It doesn't wait for the trail. A DCA deal closes at market; a combo deal uses its own close setting.

## Seeing what is waiting

- **A deal's orders** have **Open**, **Closed** and **Waiting** tabs. Waiting appears only when something is waiting: a trailing DCA wait, an armed trail, a trailing Add funds or Reduce funds, or DCA levels not yet sent to the exchange because the bot uses [smart orders](https://gainium.io/help/smart-orders).
- **A bot's deal list** has the same Open, Closed and Waiting tabs. Trailing base orders that haven't fired yet are under Waiting.
- **The chart** shows the trail levels.

## When trailing costs you

- **A bounce smaller than the distance never fires the entry.** With a 2% distance, price that falls and then bounces 1.5% at a time keeps the bot waiting. If the drop ends in a sharp V that rises 2% from the low, you buy 2% above the low, not at it.
- **A dip smaller than the distance costs you the distance.** A deal due to start at 100.00 with a 2% distance that sees price dip to 99.50 and run up buys at about 101.49, about 1.5% above an immediate buy.
- **A distance larger than the take profit target gives the profit back.** With take profit 1% and a 2% distance, the trigger arms below your average price. A pullback resets the trail at break-even and the deal stays open instead of closing at +1%.
- **Thin order books.** A trail that fires sends the order at once. On a pair with little depth, use Chasing limit or Split order for the fired order rather than Market.

## Backtests

Backtests simulate trailing base orders (with Give up after measured in candle time), DCA orders, take profit, stop loss and the combo take profit. A trail that fires fills at its trigger price plus the usual slippage and fees. Add funds and Reduce funds are manual, so backtests don't include them. See [Backtesting trading bots](https://gainium.io/help/backtesting-trading-bots).

## Bots set up before this setting

Trailing take profit and trailing stop loss used to be their own settings in the Take Profit and Stop Loss sections. They now live in the execution block. Existing bots keep their settings and run exactly as before.

Trailing is not available for grid bots, hedge bots or Signal Bots, or for take profits with several targets.
