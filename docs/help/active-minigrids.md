---
id: 104
name: Active Minigrids
slug: active-minigrids
description: >-
  Unlock trading efficiency with Active Minigrids: Start your combo deal with
  grid buy and sell orders, enhancing your combo bot's performance
createdAt: '2024-03-22T05:52:06.453Z'
updatedAt: '2026-02-24T07:44:20.558Z'
publishedAt: '2024-03-22T09:06:30.048Z'
locale: en
categories:
  - combo-bots
difficulty: intermediate
tags:
  - grid
ingested: true
ingestedAt: '2025-06-29T10:57:29.978Z'
tldr: >-
  The Active Minigrids feature in combo bots allows both buy and sell grid
  orders to be placed immediately when a deal starts, rather than waiting for a
  DCA level to be reached. This provides more trading flexibility from the
  outset by placing buy orders below the current price alongside the default
  sell orders.
---

The combo bot's "Active Minigrids" feature is designed for traders who want to initiate trades with buy orders below the current price without waiting to reach a DCA level. Normally, the combo bot only starts with a minigrid of sell orders, with each DCA adding more sell orders. Enabling "Active Minigrids" allows the bot, in a long position, to place both sell orders from the base minigrid and additional buy orders below the current price, offering more flexibility from the outset.

Let's learn more about how this feature works and how you can use it.

## Example

Let's examine an example of the BTC/USDT pair. As we load the bot default parameters, we can see the minigrid's sell orders in red. The buy orders are greyed out underneath, as these grid lines won't become active until the next DCA order is filled (in green).

![active-minigrids-1.png](https://content.gainium.io/images/content/help/active_minigrids_1_0d3340a5b1-23850d.webp)

If we enable the Active Minigrids option, the grid lines under price (buy grid orders) become green. This means these orders will be sent to exchange as limit orders as soon as the deal starts without waiting for the price to hit the DCA order.

![active-minigrids-2.png](https://content.gainium.io/images/content/help/active_minigrids_2_b1e4f3b9b4-482cf9.webp)

## How the grid cycles

Every minigrid trades the same way: when one of its sell orders fills, the bot places a buy order one level below it. When that buy fills, the sell goes back up. This happens inside every minigrid, including the base minigrid above the start price.

The example below is a long Combo bot with a start price of 100, a 5% step for the base minigrid and the DCA orders, and 5 grid levels in each minigrid. A sell order sits slightly above its level to cover trading fees.

**The base minigrid (Active Minigrids off and on).** The base minigrid covers 100 to 105. At the start, all 5 of its orders are sells, at 101, 102, 103, 104 and 105. If price rises to 103, the sells at 101, 102 and 103 fill, and the bot places buys at 100, 101 and 102. If price then falls back to 101, the buys at 102 and 101 fill and their sells go back up. So the bot buys above the start price as well as selling there, whether Active Minigrids is on or off.

**Active Minigrids off.** Nothing trades below 100 until the first DCA order fills at 95. Only then does the bot build that level's minigrid, 95 to 100, and all 5 of its orders start as sells, at 96, 97, 98, 99 and 100. A swing between 95 and 100 before that DCA order fills makes no grid trades.

**Active Minigrids on.** With Active Minigrids set to 1, the minigrid for 95 to 100 is placed as soon as the deal starts, and its 5 orders start as buys below the start price, at 95, 96, 97, 98 and 99. That level's DCA order is not placed: the grid buys replace it. When the buy at 98 fills, the bot places a sell at 99, and the cycle runs from the start of the deal. With Active Minigrids set to 2, the next level (90 to 95) is placed the same way.

**Does an active minigrid buy above start price?** No. An active minigrid sits below the start price. The buys above the start price come from the base minigrid, as described above.

**How many grid orders the deal has.** Each open minigrid holds as many orders as its grid levels setting. In the example, the deal starts with 5 grid orders (plus 5 more for each active minigrid). Every DCA order that fills opens another minigrid and adds 5 more. After all 5 DCA orders fill, the deal holds 30 grid orders; with 9 DCA orders it would hold 50. Smart Orders limits only how many DCA orders sit on the exchange at once. It does not limit grid orders.

## Active Minigrids tips
- As with any bot feature, it pays to backtest different options. Sometimes, this option can increase profitability, and sometimes, it is better to leave it off.
- To avoid possible errors, ensure that the number of active minigrids is lower than the number of smart orders.


