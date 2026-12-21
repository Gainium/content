---
id: 48
name: Webhooks - Send signals from TradingView and other programs
slug: webhooks
description: >-
  Learn how to send webhooks to your trading bots and use them as entry trigger
  signal for trading.
createdAt: '2022-11-22T13:46:17.530Z'
updatedAt: '2026-12-21T00:00:00.000Z'
publishedAt: '2022-11-22T13:46:20.790Z'
locale: en
categories:
  - trading-bots
difficulty: beginner
tags:
  - trading
  - signals
ingested: true
ingestedAt: '2025-06-29T10:57:30.032Z'
tldr: >-
  Webhooks let you trigger Gainium bot actions (open deal, close deals, add
  funds, close bot) from external platforms like TradingView by sending a JSON
  payload that names the bot by its UUID. The UUID is shown only when you ask
  for it, can be replaced at any time, and can be paired with a secret that every
  signal must carry (new bots require one). Each action only works if the matching option is
  enabled in the bot's settings first. A startDeal signal can carry its own base
  order size, take profit and stop loss for that one deal. Multiple actions can
  be concatenated in a single alert by sending an array — which is how you
  reverse a position.
---

This article will guide you through using webhooks to operate Gainium bots, including a special focus on concatenating webhook actions on the same alert by sending an array in the webhook payload.

> **Running a TradingView strategy?** A [Signal Bot](https://gainium.io/help/signal-bots) follows a strategy from one alert, long and short, without a payload per order or edits to the Pine code. Signal Bots are in beta on Gainium Cloud.

## **What are Webhooks?**

Webhooks are automated messages sent from apps when something happens. They have a message—or payload—and are sent to a unique URL. They're a simple way your online accounts can communicate and get automated messages when something new happens.

## **Setting Up Webhooks in Gainium**

### **Step 1: Understanding Gainium Bots**

Before diving into webhooks, it's essential to understand the various bots Gainium offers, such as grid, DCA, and combo bots. Each bot has unique triggers and actions that can be automated.

### **Step 2: Create a new bot**

To start, create a new bot. There are several places where the bot can accept webhooks, those include:
- Deal Start
- [Add funds](https://gainium.io/help/add-funds-to-deals)
- Take Profit
- Stop Loss
- Start bot

![webhooks.png](https://content.gainium.io/images/content/help/webhooks_8680099d81-baf1c8.webp)

Depending on where do you enable webhooks, you will have access to certain actions to be automated through them. Once you are happy with the bot configuration, click on “Add new bot,” and a new info box will appear with the webhook information.

![webhook config.png](https://content.gainium.io/images/content/help/webhook_config_9e09b29865-39398f.webp)

> **This is the step people miss.** An action only works if the matching option is switched on in the bot's settings. A bot that was not configured to *close* by webhook will happily accept a `startDeal` signal and then **silently discard** every `closeDeal` signal you send it — no error, no rejected request, nothing in the response. The most common symptom is "my bot opens trades but never closes them."
>
> The webhook info box only lists the actions your bot has actually enabled. **If an action isn't shown there, it will not work** — go back and enable it in the settings first.

| To use this action | The bot must have |
| --- | --- |
| `startDeal` | **Deal start condition** set to *TradingView / webhook signals* |
| `closeDeal` | **Take profit** enabled, with **condition** set to *Webhook* |
| `closeDealSl` | **Stop loss** enabled, with **condition** set to *Webhook* |
| `changePairs` | **Multi-pair** enabled |
| `startBot`, `stopBot`, `addFunds`, `reduceFunds` | No extra setting |

### **Step 3: Configuring Your Webhook alert (TradingView or others)**

Next, head to your webhook provider, in this case we will use TradingView as an example.

On the indicator of your choosing, click on “More” (the three dots at the end of the indicator name), then “Add alert on…”.

![TV-add-alert.png](https://content.gainium.io/images/content/help/TV_add_alert_25a34c4c24-a5f174.webp)

You will be presented with the following window. Click on “Webhook URL”.

![tv-alert.png](https://content.gainium.io/images/content/help/tv_alert_33541b208e-5d9fa4.webp)

You may input the webhook URL and the message as shown in your bot info. The alert name can be anything you want. Click on Create, and that's it!

## **Your bot's UUID and secret**

Every bot has its own **UUID**: the `uuid` field in each webhook message tells Gainium which bot the signal is for. The webhook URL is the same for every bot, so **anyone who has your bot's UUID can send it signals**. Treat it like a password.

### **The UUID is shown only when you ask for it**

Open the bot and go to its **Webhook** tab. The UUID is hidden until you click **Show UUID**.

![The bot's Webhook tab with the UUID hidden behind a Show UUID button](https://content.gainium.io/images/content/help/webhooks__uuid-hidden.webp)

Each time the UUID is shown, Gainium records it in the bot's **Events**: who viewed it and from where (the dashboard, or an API key). Bot lists and bot reads through the API no longer include the UUID. An API key needs write access to read it, through `GET /api/v2/bots/{botType}/webhook`.

Once shown, the payload examples under **Available Actions** are filled in with your bot's UUID, ready to copy into your alert.

![The Webhook tab after Show UUID: the UUID with copy and replace buttons, and the Require secret button](https://content.gainium.io/images/content/help/webhooks__uuid-shown.webp)

### **Replacing the UUID**

If you think someone else has your bot's UUID (it was in a shared screenshot, a public script or an old alert), click the **replace** icon (the circular arrows) next to it. The old UUID stops working immediately, so update every alert that uses this bot with the new one.

### **Requiring a secret**

A secret is a second value that every signal must carry in a `"secret"` field. With it, knowing the UUID is no longer enough to control the bot.

- **New bots require a secret from the start.** Copy it from the bot's Webhook tab along with the UUID.
- **Bots created before December 2026 do not, until you turn it on.** Click **Require secret** on the Webhook tab. This cannot be turned off, so update your alerts as soon as you turn it on. Until you do, a bot without a secret shows a reminder once a day for 7 days when it receives a signal; after that the reminders stop. Whether to turn it on is your choice.

![The Webhook tab of a bot that requires a secret: the UUID and the hidden secret, each with its own buttons](https://content.gainium.io/images/content/help/webhooks__secret-required.webp)

The secret has its own show, copy and replace buttons. Replacing it works like replacing the UUID: the old secret stops working at once.

A signal for a bot that requires a secret looks like this:

```json
{ "action": "startDeal", "uuid": "f944e169-2398-482b-4987-10a30eeb477b", "secret": "your-bot-secret" }
```

A signal without the secret, or with the wrong one, is refused with HTTP 400, and the refusal is recorded in the bot's Events:

- `Webhook secret missing. This bot requires "secret" in the signal; copy it from the bot's webhook settings.`
- `Webhook secret does not match. Copy the current secret from the bot's webhook settings.`

![A bot's Events: UUID views, the secret being turned on, and two refused signals](https://content.gainium.io/images/content/help/webhooks__events.webp)

**Automations** use the same protection: a new automation's webhook requires a secret, and its hook URL refuses a signal without it (HTTP 401). See [Automations](https://gainium.io/help/automations).

## **Webhook Actions Reference**

Every payload is a JSON object with at least an `action` and a `uuid`, plus a `secret` when the bot requires one:

```json
{ "action": "startDeal", "uuid": "f944e169-2398-482b-4987-10a30eeb477b" }
```

The `uuid` is the **bot's UUID from its Webhook tab** (click **Show UUID**), not the bot id from the browser address bar. A payload carrying the wrong identifier matches no bot and the signal is dropped. The examples in this article leave out `secret` for brevity; add it to every action when your bot requires one, including each item of an [array](#concatenating-webhook-actions-on-the-same-alert).

These are all the actions Gainium accepts. **An `action` value that isn't in this list is rejected** — the request comes back with HTTP 400 and a message naming the action you sent and listing the valid ones. Older integrations may have been built when an unrecognised action returned success and did nothing; if one of yours starts erroring, the action name was never working in the first place.

| Action | What it does | Extra fields |
| --- | --- | --- |
| `startDeal` | Starts a new deal. | `symbol` *(optional)* — limit the signal to one pair. Omit it and the bot uses its configured pairs. Also `baseOrderSize`, `tpPerc`, `tpPrice`, `slPerc`, `slPrice` *(all optional)* — see [Opening a deal with its own size, TP and SL](#opening-a-deal-with-its-own-size-tp-and-sl). |
| `closeDeal` | Closes open deals at the take-profit close type. | `symbol` *(optional)* — close only that pair. **Omit it and every open deal on the bot is closed.** |
| `closeDealSl` | Same as `closeDeal`, but closes at market and books the result as a stop loss. | `symbol` *(optional)* |
| `startBot` | Starts the bot (equivalent to pressing Start). | — |
| `stopBot` | Stops the bot. | `closeType`: `limit`, `market`, `cancel`, or `leave`. Defaults to `leave` (open deals are left running). |
| `addFunds` | [Adds funds](https://gainium.io/help/add-funds-to-deals) to open deals. | `qty` **(required)**, `asset` **(required)**: `base`, `quote`, `percTotal`, `percFree` or `usd`; `type` *(optional)*: `fixed` or `perc`; `symbol` *(optional)*; `price` *(optional)* — place a limit order at this price instead of a market order, see [Adding or reducing funds with a limit order](#adding-or-reducing-funds-with-a-limit-order) |
| `reduceFunds` | [Reduces funds](https://gainium.io/help/reduce-funds) in open deals. | Same as `addFunds`: `qty` **(required)**, `asset` **(required)**; `type`, `symbol` and `price` *(optional)*. With `price`, the reduction is a limit order at that price |
| `changePairs` | Changes the pairs a multi-pair bot trades. | `pairsToSet` **(required)**, an array of pairs; `pairsToSetMode`: `add`, `remove` or `replace` |

`addFunds` and `reduceFunds` are rejected (HTTP 400) if `qty` or `asset` is missing or empty, and `changePairs` is rejected without `pairsToSet`.

## **Adding or reducing funds with a limit order**

By default `addFunds` and `reduceFunds` fill straight away with a market order. Add a `price` and the order is placed as a **limit order** at that price instead, the same as choosing *Limit* when you add or reduce funds by hand in a deal. That's useful for scaling in or trimming at a level your script calculates (an ATR step, an order block, a support level) without paying the spread and taker fee.

```json
{
  "action": "addFunds",
  "uuid": "f944e169-2398-482b-4987-10a30eeb477b",
  "symbol": "BTC_USDT",
  "qty": "50",
  "asset": "quote",
  "price": "{{close}}"
}
```

- Leave `price` out and nothing changes: the order is filled at market.
- The order waits on the order book until it fills. When it fills, the deal's average price, take profit and DCA orders are updated as for any other added (or reduced) funds. When the deal closes, an unfilled order is cancelled.
- With `asset: "quote"`, the amount of coins is worked out at your `price`, not at the current price.
- The price is rounded to the pair's price step, so values calculated by your script are fine as they are.
- A buy price above the current price (or a sell price below it) fills at once, like any limit order on the exchange.
- The API's add and reduce funds endpoints take the same optional `price` field, with the same rules.

The signal is **rejected** (HTTP 400, no order placed) when:

- `price` isn't a positive number. For example, an empty value, `NaN`, or a TradingView placeholder that didn't render. Gainium won't swap your limit order for a market one.
- the bot trades several pairs and the signal has a `price` but no `symbol`. One price can only be right for one pair.

## **Opening a deal with its own size, TP and SL**

Many indicators send an entry together with its own stop loss and take profit. A `startDeal` signal can carry them, and the deal opens with those values instead of the bot's. The bot's settings don't change: the next deal uses them again.

```json
{
  "action": "startDeal",
  "uuid": "f944e169-2398-482b-4987-10a30eeb477b",
  "symbol": "BTC_USDT",
  "baseOrderSize": "50",
  "tpPrice": "68500",
  "slPrice": "61200"
}
```

| Field | What it sets for this deal |
| --- | --- |
| `baseOrderSize` | The base order size, in the same unit as the bot's base order (for example USDT on a bot sized in quote). DCA orders keep their size. |
| `tpPerc` | Take profit, as a percentage. |
| `tpPrice` | Take profit at this exact price. **DCA bots only.** |
| `slPerc` | Stop loss, as a percentage. `2` and `-2` both mean a 2% stop. |
| `slPrice` | Stop loss at this exact price. **DCA bots only.** |

A ready-to-copy example is in the bot's **Webhooks** section (DCA and Combo bots, with the deal start condition set to *Webhook*). The **TP/SL** selector switches between percentages and prices. The fields marked `// optional` there are the ones you can leave out; the marker is only on screen, so the payload you copy is plain JSON.

![Start deal example with its own base order size, take profit and stop loss in the bot's Webhooks section](https://content.gainium.io/images/content/help/webhooks__start-deal-own-tp-sl.webp)

Send only the fields you need; anything you leave out comes from the bot. Values can be numbers or text (`"50"` or `50`), which is what TradingView produces when you use placeholders such as `{{plot("TP")}}`.

How the deal uses them:

- A TP or SL from the signal **replaces the bot's whole TP (or SL) setup for that deal**: one target, closed at that price or percentage, even if the bot normally uses multiple targets or closes by webhook or indicator.
- A **price** stays fixed while the deal runs, also when DCA orders fill. A stop loss given as a price is not trailed and is not moved by *Move SL*. A stop loss given as a percentage keeps the bot's trailing and *[Move SL](https://gainium.io/help/move-stop-loss)* settings.
- You can still edit the deal's TP and SL afterwards, like any other deal.
- If the bot can't use your `baseOrderSize` (not enough balance for it, below the exchange minimum, a bot sized as a percentage of the balance, or a Risk:Reward bot), the deal opens at the bot's configured size and the bot's log says why.

The signal is **rejected** (HTTP 400, nothing opens) when:

- a field isn't a positive number. For example, an empty value, `NaN`, or a TradingView placeholder that didn't render. Gainium won't open a deal without the stop you asked for.
- it sends both `tpPerc` and `tpPrice`, or both `slPerc` and `slPrice`.
- it sends `tpPrice` or `slPrice` to a Combo or Hedge bot. Use `tpPerc` / `slPerc` there. A [hedge bot](https://gainium.io/help/hedge-bots) opens both directions, so one price would always be on the wrong side.

The deal is **not opened** (with an error in the bot's log) when:

- the take profit price is already passed (at or below the current price for a long, at or above it for a short), or the stop loss price is (at or above the current price for a long, at or below it for a short). That usually means the alert arrived late or the template is wrong.
- the signal has a TP or SL and the bot uses Risk:Reward. That bot's size is derived from its own stop loss.
- the bot trades several pairs and the signal has a price but no `symbol`.

On a bot with *[Single position per pair](https://gainium.io/help/single-position-per-pair)*, a signal that adds to an already open position ignores these fields. The position keeps its own size and exits.

## **Concatenating Webhook Actions on the Same Alert**

### **Understanding Concatenation**

Concatenating actions means executing multiple actions in sequence based on a single alert. In the context of webhooks, this involves sending an array of actions in the webhook payload.

### **Implementing Concatenation**

**Structure the Payload:** When setting up your webhook, structure the payload as an array of actions. Each action should be a distinct object within the array.

Example to start a deal adding funds right away:

```json
[
  { "action": "startDeal", "uuid": "f944e169-2398-482b-4987-10a30eeb477b" },
  {
    "action": "addFunds",
    "uuid": "f944e169-2398-482b-4987-10a30eeb477b",
    "asset": "quote",
    "qty": "50"
  }
]
```

Replace the `uuid` with your own bot's UUID (and add its `secret` if it requires one), from the bot's Webhook tab.

The actions are dispatched **in the order you list them**, and they do not all have to target the same bot — which is what makes the next section possible.

**Test the Webhook:** Before going live, test the webhook with the array payload to ensure all actions are executed as expected.

### **Reversing a Position (Long → Short and Back)**

Gainium DCA, Grid and Combo bots are **one-directional**: a bot is either long or short, because the direction is built into its logic and its statistics. So there is no single "reverse" action for them. A [Signal Bot](https://gainium.io/help/signal-bots) is the exception: it reverses from one alert and waits for the close before it opens the other side.

You can still run a strategy that flips, using **two bots and one concatenated alert**. Create a long bot and a short bot on the same pair, then make your reversal signal close one side and open the other in the same payload:

Long entry (closes the short, opens the long):

```json
[
  { "action": "closeDeal", "uuid": "SHORT-BOT-UUID" },
  { "action": "startDeal", "uuid": "LONG-BOT-UUID" }
]
```

Short entry (closes the long, opens the short):

```json
[
  { "action": "closeDeal", "uuid": "LONG-BOT-UUID" },
  { "action": "startDeal", "uuid": "SHORT-BOT-UUID" }
]
```

Exit long, and exit short:

```json
[{ "action": "closeDeal", "uuid": "LONG-BOT-UUID" }]
```

```json
[{ "action": "closeDeal", "uuid": "SHORT-BOT-UUID" }]
```

Both bots need **Deal start condition = TradingView / webhook signals** *and* **Take profit = Webhook**, per the table above. If you only set the start condition — which is easy to do, since that's the part that makes entries work — the bot will open positions and never flip out of them.

If your signal provider has separate message fields for each event (LuxAlgo's backtester, for example, has *Long Entry*, *Exit Long*, *Short Entry* and *Exit Short* message boxes), paste the matching payload into each one and set your TradingView alert message to `{{strategy.order.alert_message}}` so each order sends its own payload.

> **A reversal is two orders, not one.** The actions are sent to the bots in order, but the closing order is not guaranteed to be *filled* before the opening order is placed. On exchanges that net positions, a fast reversal can briefly show an unexpected position size before it settles. This is normal.

Some exchanges — Hyperliquid among them — do not offer a "reverse" endpoint at all, so a reversal has to be executed as a close plus an open no matter which platform you use.

## **Troubleshooting: my webhook does nothing**

A misspelled action now comes back as an error, but a correctly-named action can still do nothing — if the bot isn't configured for it, the signal is accepted and dropped further down, and the response is still a success. That silent no-op is the usual failure. Work through these in order:

1. **Is the action enabled on the bot?** Check the webhook info box — if the action isn't listed there, the setting that enables it is off. This is by far the most common cause, and `closeDeal` is by far the most common victim.
2. **Is the action spelled exactly as in the reference table?** Names are case-sensitive and there are no aliases. `closeAllDeals`, `openDeal`, `exitLong` and similar invented names are not valid actions and are rejected with HTTP 400. To close every deal on a bot, use `closeDeal` **without** a `symbol`.

   `enterLong`, `enterShort`, `exitLong` and `exitShort` deserve a special mention: the app listed them in the webhook info box for futures bots for a while, but DCA, Grid and Combo bots never acted on them, and they are refused there. Direction is a bot setting, so `startDeal` opens in the direction the bot is configured for and `closeDeal` exits it. The four actions are accepted only by a [Signal Bot](https://gainium.io/help/signal-bots), which trades both directions.
3. **Is the `uuid` the bot's current UUID from its Webhook tab?** Not the bot id from the address bar. If the UUID was replaced, alerts with the old one match no bot.
   **Does the bot require a secret?** Then every signal needs `"secret"` with the current value. A missing or wrong secret is refused with HTTP 400 and shows as *Webhook refused* in the bot's Events.
4. **Is the bot running?** A stopped bot ignores deal actions. Use `startBot` first, or start it from the dashboard.
5. **Does the `symbol` belong to the bot?** A `startDeal` for a pair that isn't in the bot's settings — or one that fails the bot's volume filter — is rejected.
6. **Check the bot's logs.** Every webhook the bot receives is recorded as a *Webhook* event on the bot, which tells you whether the signal arrived at all. If it arrived and nothing happened, you're almost certainly on point 1 or 2.
