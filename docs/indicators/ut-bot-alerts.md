---
id: 1071
name: UT Bot Alerts
slug: ut-bot-alerts
description: >-
  How the UT Bot Alerts TradingView script turns an ATR trailing stop into Buy
  and Sell signals, which Key Value to use on crypto, and how to send its alerts
  to a Gainium bot.
createdAt: '2026-12-31T00:00:00.000Z'
updatedAt: '2026-12-31T00:00:00.000Z'
publishedAt: '2026-12-31T00:00:00.000Z'
locale: en
categories:
  - technical-indicators
difficulty: intermediate
tags:
  - indicator
templateVersion: 2
tldr: >-
  UT Bot Alerts is a free, open-source TradingView script by QuantNomad. It
  trails price with a stop at Key Value × ATR and prints Buy or Sell when a
  candle closes through it. The default Key Value of 1 is very tight: on
  BTC/USDT 4h it signals about 4 times as often as Key Value 3. Its two alerts,
  UT Long and UT Short, can open and close deals on a Gainium bot. Set them to
  Once Per Bar Close, because a signal on an open candle can vanish.
kind: community
category: trend
aliases:
  - UT Bot
  - UT Bot Alerts indicator
  - UT Bot indicator
  - UTBot
author: QuantNomad
scriptUrl: https://www.tradingview.com/script/n8ss8BID-UT-Bot-Alerts/
openSource: true
license: >-
  None stated in the source code. The script is published open-source on
  TradingView, whose House Rules govern reuse of open-source scripts.
alerts: alertcondition
repaints: 'no'
faq:
  - title: What are the best UT Bot settings for crypto?
    details: >-
      Start with Key Value 3 and ATR Period 10 on 4-hour candles. The default
      Key Value of 1 signals about 4 times as often on BTC/USDT 4h, and its
      average long trade gained 0.14% before fees, less than a round trip
      usually costs.
  - title: Does UT Bot Alerts repaint?
    details: >-
      Closed candles never change. On the candle that is still forming, a Buy or
      Sell can appear and then disappear before the close, because the script
      tests the live price. Set your alerts to Once Per Bar Close and only
      finished signals reach your bot.
  - title: Is UT Bot Alerts free?
    details: >-
      Yes. It is an open-source community script. TradingView asks you to sign in
      before you add it to a chart, and a free account is enough. Sending its
      alerts to a webhook needs a paid TradingView plan.
  - title: Can I use UT Bot Alerts inside Gainium?
    details: >-
      Not as a built-in indicator. You run it on TradingView and send its UT Long
      and UT Short alerts to a Gainium bot's webhook. For a similar signal without
      TradingView, use Gainium's own SuperTrend condition.
  - title: There are many scripts called UT Bot Alerts. Which one is this?
    details: >-
      This page covers the one by QuantNomad, published in February 2020.
      TradingView's search lists about a dozen forks with similar names, so check
      the author before you add it.
related:
  - atr
  - supertrend
  - psar
sources:
  - title: UT Bot Alerts by QuantNomad, TradingView script page and source code
    url: https://www.tradingview.com/script/n8ss8BID-UT-Bot-Alerts/
  - title: UT Bot Strategy by QuantNomad, the strategy version used for the trade figures
    url: https://www.tradingview.com/script/VKMgZdYr-UT-Bot-Strategy/
  - title: Average true range, from Wilder's New Concepts in Technical Trading Systems (1978)
    url: https://en.wikipedia.org/wiki/Average_true_range
  - title: TradingView Help Center, differences between alert frequencies
    url: https://www.tradingview.com/support/solutions/43000474415-differences-between-alert-frequencies/
  - title: Gainium webhooks guide
    url: https://gainium.io/help/webhooks
---

UT Bot Alerts trails price with a stop sized by volatility and prints Buy or Sell when a candle closes through it. Traders use it to automate a trend system, because each label has a matching alert that a bot can act on.

## What is UT Bot Alerts

UT Bot Alerts is an open-source TradingView script [published by QuantNomad](https://www.tradingview.com/script/n8ss8BID-UT-Bot-Alerts/) in February 2020. QuantNomad credits the original UT Bot to the TradingView user Yo_adriiiiaan, and the idea behind the code to HPotter.

The calculation, on every candle:

- `ATR` is the [Average True Range](https://gainium.io/indicators/atr) over **ATR Period** candles.
- `distance = Key Value × ATR`.
- While the close stays above the stop, the stop sits at `close − distance` and can only move up.
- While the close stays below the stop, it sits at `close + distance` and can only move down.
- When the close crosses the stop, the stop jumps to the other side and trails from there.

How to read it:

- **Buy label under a candle:** the close crossed above the stop. The script now treats the trend as up.
- **Sell label over a candle:** the close crossed below the stop. The trend is down.
- **Candle color:** green while the close is above the stop, red while it is below.
- **The stop itself isn't drawn.** The script calculates it but only shows the crosses.

![UT Bot Alerts with default settings on BINANCE:BTCUSDT 4h, dark theme: green Buy and red Sell labels alternate every few candles](https://content.gainium.io/images/content/indicators/ut-bot-alerts__chart.webp)

Closed candles don't change. The candle still forming does: price can cross the stop, print a Buy and close back on the other side. The label then disappears. More than half of the crosses that happen inside a BTC/USDT candle are gone by its close.

### Settings and tips

| Setting | Default | What it does |
| --- | --- | --- |
| Key Vaule. 'This changes the sensitivity' | 1 | ATRs between price and the stop. A higher value gives fewer, later signals. The typo is in the script. |
| ATR Period | 10 | Candles in the ATR. |
| Signals from Heikin Ashi Candles | Off | Uses Heikin Ashi closes instead of real closes. Signals get smoother but no longer match a real price. |

**Tip:** **Key Value** sets the number of trades. On BTC/USDT 4h, 1 signals about 2.3 times as often as 2, about 4 times as often as 3 and about 6.5 times as often as 4.

![Key Vaule. 'This changes the sensitivity' 1 vs 3 on the same BINANCE:BTCUSDT 4h candles: Key Value 3 prints far fewer Buy and Sell labels](https://content.gainium.io/images/content/indicators/ut-bot-alerts__tip-key-value.webp)

*Key Value 1 vs 3 on the same candles: 3 skips the flips that reverse within a few candles.*

**Tip:** At **Key Value** 1, the average long trade on BTC/USDT 4h gained 0.14% before fees. A round trip at 0.1% per order costs 0.2%, so the default setting loses money there even when its signals are slightly right.

**Tip:** Leave **Signals from Heikin Ashi Candles** off for a bot. A Heikin Ashi close is the average of the candle's open, high, low and close, so a Buy can print at a price that was never the real close.

## Trading setups for bots

The figures below come from TradingView's own trade list for QuantNomad's [UT Bot Strategy](https://www.tradingview.com/script/VKMgZdYr-UT-Bot-Strategy/), which trades the same signals. [We tested 12 popular strategies](https://gainium.io/blog/best-tradingview-strategies) the same way.

### Follow the stop

Buy on UT Long and close on UT Short. The trade lasts as long as the trend does.

- **Entry:** the **UT Long** alert.
- **Exit:** the **UT Short** alert. It comes about 3 ATRs below the highest close.
- **Settings:** Key Value 3, ATR Period 10.
- **Timeframe:** 4 hours or 1 day. A long trade on BTC/USDT 4h typically lasts about 32 candles at Key Value 3, against 7 at the default.
- **When it fails:** in a range. On BTC/USDT 4h, about 40% of these longs won. The average win was 5.8% and the average loss 3.4%. Trading costs took most of what was left, and the worst losing streak was 8 trades in a row.

![Annotated UT Bot chart at Key Value 3, BTC/USDT 4h: a Buy at 80,726 closes on the Sell at 83,495 for 3.4%, and a later Buy at 83,909 closes at 81,850 for a 2.5% loss](https://content.gainium.io/images/content/indicators/ut-bot-alerts__follow.webp)

### Enter on UT Long, take a fixed profit

Use UT Bot for the entry and let the bot close at a target. The Sell signal stays as the way out when the target isn't reached.

- **Entry:** the **UT Long** alert.
- **Exit:** a take profit at 5%, or the **UT Short** alert if it comes first.
- **Settings:** Key Value 3, ATR Period 10. On BTC/USDT 4h, 45% of the longs reached 5% before the Sell, and 61% reached 3%.
- **Timeframe:** 4 hours.
- **When it fails:** when the pair's gains come from a few long trends. The target cuts those short and keeps every loss. On ETH/USDT 4h the same 5% target turned a profitable set of trades into a losing one.

![Annotated UT Bot chart at Key Value 3, BTC/USDT 4h, with a 5% target: a Buy at 81,348 never gets there and closes at 78,430, and a Buy at 80,726 fills its target at 84,762](https://content.gainium.io/images/content/indicators/ut-bot-alerts__target.webp)

*The same chart with a 5% target: one deal misses it and closes on the Sell, the other fills.*

## Using UT Bot Alerts in Gainium

UT Bot runs on TradingView and tells a Gainium bot what to do through a [webhook](https://gainium.io/help/webhooks). TradingView sends webhooks only on paid plans, and only with two-factor login turned on.

1. Create a DCA bot on the pair you chart. Set **Deal start condition** to **TradingView / webhook signals**.
2. To follow the stop, enable **Take profit** and set its condition to **Webhook**. Without it, the bot ignores the close signal.
3. Save the bot and open its **Webhook** tab. Copy the webhook URL, the UUID (click **Show UUID**) and the secret.
4. On TradingView, search for **UT Bot Alerts** under **Indicators** and add the one by QuantNomad. Set its first input to 3.
5. Add an alert on the script. Choose **UT Long** as the condition and **Once Per Bar Close** as the trigger. Paste the webhook URL under Notifications, and this message:

```json
{ "action": "startDeal", "uuid": "YOUR-BOT-UUID", "secret": "YOUR-BOT-SECRET" }
```

6. Add a second alert with the condition **UT Short**, the same trigger and URL, and this message:

```json
{ "action": "closeDeal", "uuid": "YOUR-BOT-UUID", "secret": "YOUR-BOT-SECRET" }
```

![The bot's webhook settings in Gainium, showing the secret that every signal has to carry](https://content.gainium.io/images/content/help/webhooks__secret-required.webp)

`closeDeal` without a `symbol` closes every open deal on the bot, which is what you want on a bot with one pair.

- **For the fixed-profit setup,** set Take profit to 5% and enable **Stop loss** with its condition on **Webhook**. In the UT Short message, use `closeDealSl` instead of `closeDeal`.
- **To trade both directions,** use a second bot set to Short on a futures account. UT Short opens it and UT Long closes it.
- **To follow the strategy version,** a [Signal Bot](https://gainium.io/help/signal-bots) trades long and short from one alert on UT Bot Strategy.
- **In the first setup, keep a percentage stop loss on the bot.** If TradingView doesn't deliver the UT Short alert, the stop still closes the deal.
- **Try it in [paper trading](https://gainium.io/help/paper-trading-forward-testing) first** and check that the deals open and close on the labels you see.

## Related indicators

- [Average True Range (ATR)](https://gainium.io/indicators/atr): sets the distance of UT Bot's stop, so read it to see how far price must move for a flip.
- [Supertrend](https://gainium.io/indicators/supertrend): the same trailing-stop idea, built into Gainium, so it needs no TradingView alert.
- [Parabolic SAR](https://gainium.io/indicators/psar): a stop that tightens with time, where UT Bot's only moves with price and ATR.
