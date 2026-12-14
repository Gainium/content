---
id: 1065
name: Trailing up and trailing down for grid bots
slug: grid-trailing-up-down
description: >-
  How trailing up moves a grid bot up one step at a time when price breaks above
  it, how trailing down adds buy levels below a spot grid with extra funds, and
  how futures grids move down instead, with the same size.
createdAt: '2026-12-14T00:00:00.000Z'
updatedAt: '2026-12-14T14:00:00.000Z'
publishedAt: '2026-12-14T00:00:00.000Z'
locale: en
categories:
  - grid-bots
difficulty: intermediate
tags:
  - beta
  - grid
tldr: >-
  Trailing up keeps a spot grid bot trading when price rallies above the top:
  each time price climbs one full step above the grid, the bot cancels its
  lowest buy order and places a buy at the old top, so the whole grid moves up
  one step with the same number of levels and the same budget. Trailing down
  keeps it trading when price falls below the bottom: the bot adds one buy
  level below the grid, paid with extra funds from your free balance, until it
  reaches the floor price you set. Held coins are never sold to move the grid.
  On USDⓈ-M futures grids (Long, Short or Neutral) both directions move the
  whole grid one step, so the position size never grows, and you set a limit
  for each direction. Both are in beta.
faq:
  - title: Does trailing up buy coins at market?
    details: >-
      No. Above the top of the grid the bot holds only quote. A move cancels the
      lowest buy order and places a limit buy at the old top, below the current
      price. Nothing is bought until price comes back down to it.
  - title: Why does trailing down need extra funds?
    details: >-
      Below the grid the bot already holds the coins it bought on the way down,
      and their sell orders stay in place. A new buy level below the grid needs
      new quote. The form shows the most it can use before you start the bot.
      The funds are not reserved; if your free balance runs out, trailing down
      pauses until funds are available again.
  - title: Does the grid move back down after it trailed up?
    details: >-
      No. A grid that moved up stays where it is. If price falls back, the bot
      trades the new range as usual, and trailing down (if on) extends it below.
  - title: Does my stop loss move with the grid?
    details: >-
      On spot grids, a stop loss by price stays at the price you set. On futures
      grids with only one direction on, a stop loss by price moves one step with
      each move away from it: up with trailing up on Long and Neutral grids,
      down with trailing down on Short grids. With both directions on it stays.
      A stop loss by value (%) is based on the bot's value, so it already
      follows the bot wherever the grid is.
  - title: Which grid bots can use trailing?
    details: >-
      Spot grid bots with the Long strategy whose order size is fixed in the
      quote currency, and USDⓈ-M (linear) futures grid bots with any strategy,
      with arithmetic or geometric grids. COIN-M futures grids are not
      supported.
---

A grid bot trades inside the range you set. When price leaves the range, a normal grid stops
trading and waits in **range** status (see [What happens when the price is out of
range?](https://gainium.io/help/what-happens-when-the-price-is-out-of-range)). Trailing lets the
bot follow the price instead.

**Beta:** trailing up and trailing down are in beta. In the grid bot form they carry a **Beta**
mark, with a **Join the beta** link in place of the switch. Click it, or open
[Settings → Beta programs](https://app.gainium.io/settings/beta-programs), find the **Grid trailing
up / down** card and click **Join beta**. The switches then appear in the form. During the beta,
trailing works on paper trading bots.

## Where to find it

Create or edit a grid bot in **Manual** mode and open the **Range** section. At the end of it
there are two switches: **Trailing up** and **Trailing down**. Turning one on shows its limit
field. With trailing down on, the form also shows **Extra funds: up to …**, the most quote it can
add below the grid.

![Trailing up and Trailing down switched on in the grid bot form, with their limits and the extra funds trailing down can use](https://content.gainium.io/images/content/help/grid-trailing__form-spot.webp)

## Trailing up

Turn on **Trailing up** to keep trading when price rallies above your grid.

- When price climbs **one full grid step above the top**, the grid moves up one step. The bot
  cancels its lowest buy order and places a buy order at the old top price.
- The number of levels, the grid step and the budget stay the same. For a geometric grid the step
  is a percentage, so the new level is the same percentage above the old top.
- It repeats while price keeps climbing: one step at a time, at most one step a minute, so a sudden
  spike does not put a ladder of buys right under it.
- **Trailing up limit** (optional): the highest price the top of the grid may reach. When the next
  move would pass it, trailing stops and the bot waits in range status as usual.

Example: a grid from 40,000 to 44,000 with 10 levels (step 400). Price reaches 44,400. The buy at
40,000 is cancelled, a buy is placed at 44,000, and the grid is now 40,400 to 44,400. At 44,800 it
moves again, to 40,800 to 44,800.

No coins are bought at market. Above the grid you hold only quote, and the new buy sits below the
current price, waiting for a pullback.

## Trailing down

Turn on **Trailing down** to keep trading when price falls below your grid.

- When price falls **below the lowest level**, the bot adds one buy level one step below the grid.
  Normally it rests below the current price and fills only if the price keeps falling. If the price is already below the new level (for example, the bot started under its range, or the price dropped a lot within a minute), the order is placed above the market and fills right away. The grid catches up one level per minute until it reaches the price or the floor.
- When it fills, the bot places the matching sell one step above it, like any other level.
- When price falls below the new lowest level, the bot adds another one, and so on.
- The coins you already hold and their sell orders stay where they are. Nothing is sold at a loss to
  make room.
- **Trailing down limit** (required): the lowest price the grid may extend to. Below it, trailing
  down stops.

**Trailing down uses extra funds.** Each added level costs one level's order size in quote, on top
of the bot's budget. The form shows the most it can use: the number of levels between your low
price and the trailing down limit, times the order size. These funds are not locked in advance. If
your free balance is not enough for the next level, trailing down pauses, the bot writes an event,
and it tries again later. The bot's budget and P&L include the extra funds once a level is added, so
an extension never shows up as profit or loss on its own.

## Futures grids

On USDⓈ-M futures grid bots (Long, Short or Neutral) trailing never adds levels or funds:

- **Trailing up** works as on spot: one full step above the top, the grid moves up one step.
- **Trailing down** mirrors it: one full step below the low, the bot cancels its top order and places
  an order at the old low, so the grid moves down one step.

Each move changes two orders. The number of levels, the budget and each order's quantity stay the
same, so the most the position can reach never grows. Both limits are required: the highest price the top may reach, and the lowest price
the low may reach. They must stay inside your take profit and stop loss by price.

With only one direction on, a stop loss by price moves with the grid when it moves away from it, by
one grid step: up on Long and Neutral grids with trailing up, down on Short grids with trailing down.
Take profit never moves. With both directions on, neither moves. **Add funds** is not available
while a futures grid trails.

![Bot events of a Short futures grid with trailing down: each move down is followed by the stop loss moving one step down with the grid](https://content.gainium.io/images/content/help/grid-trailing__events.webp)

## Seeing what the grid did

- **Grid bots table:** a chip next to the bot status. `↑3` means the grid moved up 3 steps, `↓2`
  means 2 levels were added below the start (on futures, 2 moves down). A direction turns amber when it stopped (limit
  reached, order size below the exchange minimum, or not enough free balance). Hover the chip for
  the details.
- **Bot details:** the **Grid Info** section has a **Trailing** card with the same chip, the range
  the bot started with and the extra funds trailing down has used.

  ![The Trailing card in a grid bot's details: moved up 0 and down 2 times, started at 46,940 – 46,990, with 199.82 USDT of extra funds used](https://content.gainium.io/images/content/help/grid-trailing__drawer-card.webp)

- **Chart:** the bot card chart draws your trailing limits as **TRAIL ↑** and **TRAIL ↓** lines, and
  a vertical marker at each move.

  ![A futures grid bot card: the TRAIL ↑ and TRAIL ↓ limit lines above and below the grid, and a marker at each move](https://content.gainium.io/images/content/help/grid-trailing__card-chart.webp)

- **Bot events:** one line per move, for example "Grid moved up: 45000–46400 → 45276.58–46685.18
  (move 1)" or "Grid extended down: buy level added at 46925.57 …".

## When trailing costs you

- **A spike and a reversal.** After trailing up through a rally, the grid's buys sit near the top.
  If price drops back, they fill on the way down, higher than your original grid would have bought.
  A trailing up limit caps how far the grid follows.
- **A long fall.** Trailing down keeps buying as price falls. Set the trailing down limit to the
  lowest price you are willing to keep buying at, and keep the extra funds estimate in mind.
- **Take profit and stop loss by price** (spot) still apply at the prices you set. With trailing up and a
  take profit by price, the trailing up limit must be at or below the take profit price. With
  trailing down and a stop loss by price, the trailing down limit must be at or above it.

## Backtests

Grid backtests simulate trailing the same way the bot does it, and the backtest overview shows how many times the grid moved up and how many levels it added below (on futures, how many times it moved down).

## Prefer indicators?

If you want a grid that starts new ranges from indicator signals, a Combo bot does this with
minigrids. See [How Combo bots replace grid trailing up and trailing
down](https://gainium.io/help/trailing-up-down-combo).
