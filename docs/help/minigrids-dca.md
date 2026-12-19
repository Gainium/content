---
id: 133
name: Combo Minigrids DCA
slug: minigrids-dca
description: >-
  Maximize your trading potential with Gainium's DCA Minigrids, combining grid
  and DCA strategies for optimal entries and exits in volatile markets.
createdAt: '2024-10-07T08:00:11.304Z'
updatedAt: '2026-02-24T07:44:20.576Z'
publishedAt: '2024-10-07T08:00:13.395Z'
locale: en
categories:
  - combo-bots
difficulty: advanced
tags:
  - grid
  - dca
ingested: true
ingestedAt: '2025-06-29T10:57:30.016Z'
tldr: >-
  DCA Minigrids in Gainium''s Combo Bot combine grid and DCA strategies by
  placing multiple mini-grid levels within each DCA order range, maximizing
  profit from small price fluctuations. Configure DCA orders, step percentage,
  minigrid levels, and optionally enable Smart Orders.
---

### DCA Minigrids in Gainium's Combo Bot

**DCA Minigrids** in the Combo Bot feature is a hybrid trading strategy combining elements of both Grid and DCA strategies. This tool allows you to set up multiple **mini-grids** within the range of your DCA orders to maximize profits in volatile market conditions. Here’s a detailed breakdown of the settings using the tooltips for reference.

### Key Settings for DCA Minigrids:
- **DCA Orders (5)**:This setting defines the number of DCA orders the bot will place during a deal. In this example, the bot will place 5 DCA orders. More DCA orders can cover a broader price range and provide more opportunities to buy or sell.
- **DCA Order Amount**:The amount allocated to each DCA order. In this case, it’s **3.178095 USDT** per order, which is customizable based on the trader’s risk tolerance and capital.
- **Orders Step (5%)**:This determines the percentage price drop required between each DCA order. Setting it to 5% means the bot will place a new order every time the asset’s price drops by 5%.
- **DCA Minigrid Levels (5)**:This specifies the number of grid levels within each DCA order. Setting it to **5** levels ensures that after each DCA order is triggered, the bot will place 5 grid orders within that price range to maximize profits from smaller price fluctuations.
- **[Active Minigrids](https://gainium.io/help/active-minigrids)**:Enabling this option allows the bot to open buy orders below the current price, creating a grid under the base minigrid instead of placing DCA orders.
- **Smart Orders**:If enabled, this allows the bot to only lock funds for **active** orders, freeing up capital for other trades until the remaining orders are activated. This is useful for managing capital efficiently when trading multiple assets.
- **Step Scale**:This setting multiplies the percentage step between each DCA order. A **Step Scale** of 1 means the steps between each order remain constant, while increasing the value progressively widens the gap between each order.
- **Volume Scale**:This multiplier adjusts the amount for each DCA order progressively. A **Volume Scale** of 1 means the order sizes remain the same, but increasing the value will scale up the amount for each subsequent DCA order.

![image.png](https://content.gainium.io/images/content/help/image_1630be8a41-6654a4.webp)
*DCA Minigrids Combo*

### Practical Use and Configuration

![DCA Minigrids settings inside the Combo Bot builder](https://content.gainium.io/images/content/help/minigrids-dca__add1.webp)

The DCA Minigrids feature is particularly useful in volatile markets. Here’s how you might configure it:
- Set **DCA Orders** to 5 to allow the bot to place 5 orders across different price levels.
- Use a **5% Order Step** to ensure orders are spaced far enough apart to capture meaningful price movements.
- Configure **5 Minigrid Levels** to have grid orders within each DCA, ensuring profits even with small price fluctuations within the range.

### How the grid cycles

Every minigrid trades the same way: when one of its sell orders fills, the bot places a buy order one level below it. When that buy fills, the sell goes back up. This happens inside every minigrid, including the base minigrid above the start price.

Take a long Combo bot with a start price of 100, a 5% step for the base minigrid and the DCA orders, 5 DCA orders and 5 grid levels in each minigrid. A sell order sits slightly above its level to cover trading fees.

- **Base minigrid:** covers 100 to 105. At the start, all 5 of its orders are sells, at 101, 102, 103, 104 and 105. If price rises to 103 and sells fill at 101, 102 and 103, the bot places buys at 100, 101 and 102. So the bot also buys above the start price, with Active Minigrids off and on.
- **DCA minigrids, Active Minigrids off:** nothing trades below 100 until the first DCA order fills at 95. Then the bot builds the minigrid for 95 to 100, and all 5 of its orders start as sells, at 96, 97, 98, 99 and 100. The next DCA order at 90 opens a minigrid for 90 to 95, and so on down to 75.
- **DCA minigrids, Active Minigrids on:** the first N DCA minigrids (N is the Active Minigrids setting) are placed as soon as the deal starts. Their orders start as buys below the start price: with N = 1, at 95, 96, 97, 98 and 99. Those levels' DCA orders are not placed, because the grid buys replace them. See [Active Minigrids](https://gainium.io/help/active-minigrids).

**How many grid orders the deal has.** Each open minigrid holds as many orders as its grid levels setting, so the total grows by that number with every open minigrid. In the example, the deal starts with 5 grid orders (with Active Minigrids off). After the first DCA order fills it holds 10, and after all 5 fill it holds 30. With 9 DCA orders it would reach 50. Smart Orders limits only how many DCA orders sit on the exchange at once. It does not limit grid orders.
