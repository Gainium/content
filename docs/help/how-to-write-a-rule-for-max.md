---
id: 1057
name: How to write a rule for Max
slug: how-to-write-a-rule-for-max
description: >-
  Max carries out the rules you write for a bot. How to write a rule Max can
  check: what Max can see, what makes a rule clear, and bad and better
  examples for each setting.
createdAt: '2026-10-02T00:00:00.000Z'
updatedAt: '2026-12-27T00:00:00.000Z'
publishedAt: '2026-10-31T00:00:00.000Z'
locale: en
categories:
  - trading-bots
  - platform
difficulty: intermediate
tags:
  - max
  - ai
tldr: >-
  Max only does what your rule says, so write it as a check Max can run on
  the data he sees: name what to watch, the condition, the timeframe, what to
  do, and what to do when it's unclear. Replace vague words like "strong" with
  a measure. Adjusting TP % and closing early share one rule, so write both
  parts in it and say which comes first. The examples here show how to phrase
  a rule; they are not recommendations.
---

When Max runs on a bot, he carries out **your** written rules, inside the limits you set. Gainium doesn't write the strategy and Max doesn't choose one for you. Max acts on a setting only by its rule. Most settings have a rule field of their own; the take-profit options share one (see [Take profit](#take-profit-range-and-early-close)).

> **The examples on this page show how to phrase a rule. They are not recommendations, and nothing here promises a result. You decide your rules.**

## What Max can see

For a bot, Max can read:

- **Price and candles** of the pairs the bot trades, and any indicator from the bots' own indicator library computed on them.
- **A market snapshot** of those pairs on up to four timeframes: trend (EMA 20/50 and its slope), RSI(14), ATR(14) and the volatility level, the last swing high and low, and support and resistance levels found from recent turning points (price, distance from the current price, number of touches).
- **The deal's own data**: average price, DCA orders filled, time in the deal, unrealised P&L, distance to its take profit, stop loss and next DCA order, funds used, and its current take profit and stop loss values.
- **The bot's statistics per pair** (deals, win rate, average duration, drawdown) and **Max's own past decisions** on this bot with their outcomes.
- **BTC's trend and volatility** on the bot's exchange (1h, 4h and 1d), and the crypto fear & greed index.
- **Screener data**, the same as on Gainium's Screener page: market cap, market cap rank (CoinGecko's global market-cap rank), 24h volume and its change, price change over 1h, 24h, 7 days and 30 days, distance from the all-time high, and categories. Max can read it for the bot's coins, for other coins you name in the rule, and for the top coins by market cap (up to the top 100). The top-coins list includes only coins in Gainium's Screener. The data comes from CoinGecko and is refreshed about every 5 hours, so it suits rules like "only coins in the top 50 by market cap", not minute-by-minute moves.
  - **A coin that isn't in Gainium's Screener** is fetched from CoinGecko on demand when Max needs it. Those rows have no categories and no volume change.
  - **A coin CoinGecko doesn't list, or lists without a rank, has no rank**, so a rank condition can't be confirmed for it. Max treats a condition he can't confirm as not met, and does what your rule says for that case. With "Only open deals on coins in the top 50 by market cap" as your entry rule, he skips the deal.

The **entry filter** decides in one quick step from a snapshot: the market snapshot on three timeframes around the signal, the coin's screener data (market cap, rank, 24h volume, 24h and 7-day change), the pair statistics and past entry decisions. The **exit filter** does the same with the market snapshot, the screener data, the deal and past exit decisions. There Max can't fetch other indicators, candles or coins.

Max **can't** see news, social media, announcements, order books, funding rates, prices or candles of other pairs (apart from BTC), other exchanges, your other bots or balances, or anything about the future. A rule that depends on those can't be carried out.

## What makes a rule clear

- **A condition Max can check.** Name what to watch and the test: "price within 1% under a resistance", not "near resistance".
- **A timeframe.** "On the 4h chart", "the last 5 candles", "in the last 2 days".
- **What to do.** Skip, hold, close, or the value to set.
- **What to do when it's unclear.** "If there is no resistance inside my range, set 2%."
- **No vague words without a measure.** "Strong", "significant", "good", "safe" and "best" mean nothing to Max until you say how to measure them.

Use Max for rules that need judgement, such as reading levels, how price is moving, or where the deal stands. If a plain bot condition already does the job (a fixed TP %, an RSI threshold for starting deals), set that in the bot instead.

## Entry filter

Turn it on in the bot's **Deal Start** section with **Let Max approve new deals by your rule**. Max checks this rule each time a new deal is about to open, and skips the deal only when the rule says so. **Decide within** sets how long the deal waits for his answer, and **If no answer** chooses what happens then: **Open the deal** or **Skip the deal**.

| Bad | Better |
|---|---|
| Only open good trades. | Skip the deal if price is within 1% under a 4h resistance that rejected it at least 3 times in the last 2 days. |
| Don't buy into a crash. | After a drop of more than 5% within the last 6 hours, skip new deals until two 1h candles in a row close above the previous one. |
| Avoid bad entries near the top. | Skip the deal if the last swing high on the 4h chart is less than 1.5% above the price. |

## Take profit: range and early close

**Adjust TP %** and **Also allow early close at market** sit in the same box and share one **Your rule** field. When both are on, the one rule covers both, so write a part for each. Turn on only one and the rule is just for that one.

Gainium sets no order between the two parts. If both could apply on the same check, say in the rule which comes first.

| Bad | Better |
|---|---|
| Move the TP to resistance and close if it turns. | First check the close: if two 4h candles closed below the last support and the deal is in loss, close it and don't change the TP. Otherwise set TP 0.3% under the nearest 4h resistance inside my range; if there is none, set 2%. |

The rule can be up to **280 characters** while **Adjust TP %** is on, including when early close is on too. With early close alone it can be up to **1,000 characters**.

**Adjust TP %.** Max moves your take profit inside the range you allow, by your rule. This needs a single take-profit target.

| Bad | Better |
|---|---|
| Take more profit when the market is strong. | Set TP 0.3% under the nearest 4h resistance inside my range; if there is none, set 2%. |
| Aim higher if it's trending. | If the 4h trend is up and the next resistance is more than 3% away, use the top of my range; otherwise the bottom. |

**Early close at market.** The option has this name when the bot has no single TP % for Max to adjust, for example with several take-profit targets. On each check, Max closes an open deal at market only when your rule says so.

| Bad | Better |
|---|---|
| Close it if it looks bad. | Close the deal if two 4h candles close below the last support it held and it is still in loss. |
| Get out if it's going nowhere. | Close the deal if it has been open more than 5 days and price has stayed within 1% of the average price for the last 48 hours. |

## Exit filter (take profit on a signal)

With **Max confirms each exit** on (only with an Indicators or Webhook take profit), Max decides when your take-profit signal fires: he holds the deal open only when your rule says so. Otherwise the deal closes as usual, and it also closes if Max doesn't answer in time. Stop loss and manual closes are never held. This option uses the same box and the same **Your rule** field as early close, so if both are on, write both parts in it.

| Bad | Better |
|---|---|
| Hold if it can go higher. | Hold while the 1h trend is still up (higher lows on the last 5 candles) and the next resistance is more than 2% away; otherwise close. |
| Let winners run. | Hold if the move is still trending cleanly (each of the last 3 1h candles closed higher) and price is not within 1% of a 4h resistance. |

## Stop loss

Max moves your stop by your rule. That includes raising it to lock in profit. With **Only raise the stop** on, Max only ever moves it toward profit and never switches it off. With it off, Max may also lower the stop within your range, and you can tick **Max may also switch the stop off**.

The range is optional. **From** is the lowest stop Max may set and **To** the highest, both in % from the average price (negative is in loss, positive locks profit). Leave **To** empty and Max may keep raising the stop as the profit grows. Leave **From** empty and a first stop on a deal that has none is at break-even or in profit. If your rule should place a stop on the loss side, set a negative **From**.

If the bot's stop loss is off, use **Let Max place a stop in profit** in the **Stop Loss** section (or the Max mark in its header). Deals open without a stop, and the stop stays off until your rule sets one on a deal.

| Bad | Better |
|---|---|
| Protect my profits. | Once the deal is up 3%, raise the stop to 0.3% under the last 1h support the price held. |
| Tighten the stop when it's risky. | When the 4h ATR % is above its 30-day average, move the stop to 0.5% under the most recent 4h swing low. |
| Don't get stopped out by noise. | Keep the stop at least 1.5 × the 1h ATR below the price; raise it only when a new 1h swing low forms. |

## Other settings

Use the Max mark next to a setting, such as the trailing settings, to give Max a rule for it. Max changes a number setting only inside your limits, and switches an on/off setting only as your rule says.

| Bad | Better |
|---|---|
| Adjust it when needed. | When the 4h ATR % is above its 30-day average, use the top of my range; otherwise the bottom. |
| Turn it on when it makes sense. | Switch it on when price is within 1% of a 4h resistance that rejected it twice this week; otherwise off. |

## Deal size and waiting

**Let Max size new deals by your rule**, next to **Base order size**, lets Max size a new deal as your rule says. **Smallest** and **Largest** are multiples of the size you configured (1× is your size), and **Applies to** chooses **Base order only** or **Whole deal (base + DCA)**. It isn't available when the size is a % of your balance or comes from risk/reward.

**Max may wait and re-check**, in the entry filter (indicator or webhook starts only), lets Max hold a signal and check it again later when your wait rule says so. **Max checks** and **Check every** limit how long the bot waits, and **After the last check** chooses **Open the deal** or **Skip the deal**. Every check uses credits.

Write both rules in your own words, with the same clear conditions as above. Gainium supplies no rule for them.

## General guidance

Optional context Max keeps in mind when he applies your setting rules. It never triggers a change by itself, so use it to define your terms, not to give orders.

| Bad | Better |
|---|---|
| Make me money. | By "support" I mean a level the price bounced from at least twice in the last week on the 4h chart. |
| Be careful. | When my rules say "a sharp drop", I mean more than 4% within 6 hours. |

## Getting help from Max

Next to each rule field, **Ask Max about this rule** opens the Max chat with the bot, the setting and your current rule filled in. The message is not sent until you send it.

In that conversation, Max will:

- explain concepts in general terms, such as what support and resistance are or ways people measure momentum and volatility;
- tell you what he can and can't see for a bot;
- ask questions until your own idea is precise;
- show generic example phrasings like the ones on this page, each labelled as an illustration, not a recommendation.

Max won't:

- recommend a rule, a value or an indicator for your bot;
- turn a vague goal like "make profit" or "be safe" into a strategy. He'll ask which conditions you want him to apply instead;
- give market opinions or predictions.

You write the rule in the rule field and save it yourself. Nothing in the chat is saved as a rule.
