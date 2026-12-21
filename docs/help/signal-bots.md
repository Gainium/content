---
id: 1062
name: Signal Bots - Run a TradingView strategy from one alert
slug: signal-bots
description: >-
  A Signal Bot follows a TradingView strategy from one alert built only from
  TradingView placeholders. It opens, adds, reduces, reverses and closes as the
  strategy does, and logs every signal with what it did and why.
createdAt: '2026-12-02T00:00:00.000Z'
updatedAt: '2026-12-21T00:00:00.000Z'
publishedAt: '2026-12-02T00:00:00.000Z'
locale: en
categories:
  - trading-bots
  - walkthrough-guides
difficulty: intermediate
tags:
  - signals
  - trading
  - bot
tldr: >-
  A Signal Bot trades only on signals. Paste one generated message into one
  TradingView alert on your strategy and the bot follows the strategy's
  position on every pair of the bot: open, add, reduce, reverse and close. It
  needs no edits to the Pine code, so it works with protected and invite-only
  strategies. Every signal that reaches the bot is in its signal log with the
  outcome and the reason, and "Send test signal" checks your setup without
  trading. On Gainium Cloud, Signal Bots are in beta and enabled on request.
---

A **Signal Bot** is a bot that acts only on signals. It never opens a deal by itself. You give it one webhook alert from a TradingView strategy, and it keeps your exchange position in line with the strategy: when the strategy goes long, the bot opens a long; when the strategy adds, reduces, reverses or goes flat, the bot does the same.

One Signal Bot trades long and short, on one pair or several, with one deal per pair at a time.

> **Beta.** On Gainium Cloud, Signal Bots are in beta and are enabled for accounts on request. Ask for access on the [community forum](https://community.gainium.io/) or through support. If you don't see **Signal Bots** in the menu or in the new-bot wizard, it isn't enabled for your account yet. Self-hosted installations have it available.

## Who it is for

- **You run a protected or invite-only strategy.** You can add an alert to it, but you can't edit its code. A Signal Bot reads the strategy's own position from TradingView's placeholders, so no line of Pine has to change.
- **You have your own strategy and don't want to write a payload for every order.** The usual [webhook](https://gainium.io/help/webhooks) setup needs a separate message per action and a long and a short bot. A Signal Bot needs one message.
- **You are moving from 3Commas, Altrady or OKX signal bots.** See [Coming from 3Commas or Altrady](#coming-from-3commas-or-altrady).

If your alerts come from an *indicator* rather than a strategy, a Signal Bot still works, with [manual actions](#manual-actions-for-indicators-and-scripts).

## How it follows the strategy

Each alert carries the strategy's position before and after the order: flat, long or short, and the position size. Gainium treats the alert as the position the strategy now wants on that pair, compares it with what the bot holds, and acts on the difference.

| The strategy is now | The bot holds on the pair | What the bot does |
| --- | --- | --- |
| flat | a deal | Closes it. |
| flat | nothing | Nothing. |
| long, was flat | nothing | Opens a long deal. |
| long, was short | a short deal | Closes the short, waits until it is closed, then opens a long. |
| long, was short | nothing | Opens a long deal. The short was already closed. |
| long, was long, size went down | a long deal | Reduces the deal by the same share the strategy sold. Selling 99.9% or more closes it. |
| long, was long, size went up | a long deal | Adds to the deal by the same share the strategy bought. |
| long, was long | nothing | Nothing, and the log says why. With **Open when strategy already in a position** on, it opens a long deal. |
| long | a short deal | Closes the short, then opens a long. |
| short … | … | The same, mirrored. |

The strategy's sizes are used only as **ratios**. If the strategy holds 2 contracts and sells 1, the bot reduces its deal by 50%. How big a new deal is always comes from the bot's **Base Order Size**, not from the strategy.

If the strategy goes short and **Allow short** is off, the bot closes any long it holds on that pair and opens nothing.

## Create a Signal Bot

**Signal Bots** has its own entry in the menu. Click **+** next to it to create a bot, or **›** to list your Signal Bots (running ones first) and open one. You can also click **New** on the Signal Bots page, or pick **Signal** in the new-bot wizard.

![The Signal Bots entry in the menu, opened to list the Signal Bots](https://content.gainium.io/images/content/help/signal-bots__signal-sidebar.webp)

The form uses the same fields as the DCA bot form, in the sections Basic, Pairs, Strategy, Signal, Take Profit and Stop Loss. The tabs at the top of the form jump to a section. The chart next to the form shows the pair you click in the form.

![The new Signal Bot form: Basic, Pairs, Strategy, Signal with the signal close execution, Take Profit, Stop Loss, and the credit cost in the footer](https://content.gainium.io/images/content/help/signal-bots__signal-bot-form.webp)

### Basic

- **Bot Name**: shown in the bot list. Leave it empty to name the bot after its only allowed pair or its quote currency.
- **Exchange**: the exchange account the bot trades on. It can't be changed after the bot is created.
- **Max open deals**: how many deals the bot can hold at the same time, long and short counted together. Required, a whole number from 1 to 200, default 1. There is no unlimited setting. A signal that would open a deal above the limit is not executed. One deal per pair at a time.

### Pairs

You don't pick the pairs the bot trades: they come from the signals. See [Pairs come from the signal](#pairs-come-from-the-signal).

- **Quote currency** (required): the one currency the bot trades in, for example USDT. It starts as the exchange's main quote currency, usually USDT. The bot takes only pairs quoted in it, and its order size, balance and profit are in it. To trade pairs quoted in another currency, create another Signal Bot.
- **Allow list** (optional): only these pairs.
- **Block list** (optional): never these pairs.

The allow and block lists offer only pairs in the chosen quote currency.

### Pairs come from the signal

The bot takes the pair from the alert's ticker. TradingView suffixes such as `.P` and `PERP` and exchange prefixes such as `BINANCE:` are handled, and the ticker is matched to the exchange's markets. On the pair's first signal, the pair is added to the bot automatically, so one alert per chart is all you set up.

A signal is refused, and shown in the signal log with the reason, when:

- the ticker matches no market on the bot's exchange;
- the pair isn't quoted in the bot's quote currency;
- the pair isn't on the allow list (when you set one);
- the pair is on the block list.

If you filter out a pair after the bot opened a deal on it, the bot still takes the signal that closes that deal, but it never opens a new deal on the pair.

### Strategy

- **Margin & Leverage** (futures only): **Margin Type** isolated or cross, and **Leverage** from 1× to 125×. The bot sets them on a pair before it opens a deal there. A paper account offers isolated only.
- **Profit Currency** (spot only): quote or base.
- **Base Order Size**: the size of each new deal. Pick the unit next to it: the quote currency, base currency, USD, or a percent of your free or total balance in the quote currency. The field shows your balance in the quote currency, and the 25%, 50% and 75% buttons fill in that share of it. The hint under it shows the exchange's minimum order.
- **Base order execution**: how the order that opens a deal is placed. **Market** (default) fills right away. **Limit** waits at the price when the signal arrived and may not fill if the price moves away. **Chasing limit** follows the price until it fills. **Split order** places a large order as several smaller ones; it isn't offered on spot when **Allow short** is on. See [Order execution](https://gainium.io/help/order-execution).

### Signal

| Setting | Default | What it does |
| --- | --- | --- |
| **Allow short** | On for futures, off for spot | Lets signals open short deals. Off: the bot never opens a short. |
| **Reverse on opposite enter** | On | Manual actions only. An enter for the other side closes the open deal, waits until it is closed, then opens the new side. Off: such a signal is refused. Strategy alerts always follow the strategy. |
| **Open when strategy already in a position** | Off | Strategy alerts only. When an alert shows the strategy already in a position the bot doesn't hold, open a deal to catch up. Off: do nothing and wait for the strategy's next entry. |
| **Size from signal** | Off | Manual actions only. A new deal uses the `size` in the message instead of the base order size. |
| **Max signal age** | 120 seconds | Signals whose timestamp is older than this are refused, so a delayed alert can't trade at an old price. 0 means no limit. |
| **Signal close execution** | Market | How the bot closes a deal when a signal asks it to. See [How a signal closes a deal](#how-a-signal-closes-a-deal). |

### Take Profit and Stop Loss

Turn each on with the switch in its header.

- **Take Profit**: the bot closes the deal at this profit, even if the strategy is still in the position. Type a percent or use the 1%, 5% and 10% buttons. Its execution is Market, Limit or Split order. By default the take profit is a limit order that rests at the target.
- **Stop Loss**: the bot closes the deal at this loss, below the entry for a long and above it for a short. It shows as a negative percent, as in the DCA form. Its execution is Market (default), Chasing limit or Split order.

Without them, deals close only on a signal. See [Bot exits and strategy exits](#bot-exits-and-strategy-exits) for what happens when the bot exits first.

### Global variables

The link button in **Bot Name**, **Max open deals**, **Base Order Size**, **Take Profit** and **Stop Loss** binds the field to a [global variable](https://gainium.io/help/global-variables). The bot then uses the variable's value, and changing the variable changes every bot bound to it. A bound Max open deals is the limit the bot enforces and the number its credits are counted from.

### Footer

The footer shows the credit cost of the bot (see [Credits](#credits)) and, when you create a bot, the capital it needs: the base order size × Max open deals. The capital isn't shown when the order size is a percent of your balance. The **⋮** menu has **Reset to defaults**. When you edit a bot, the footer also has **Start** or **Stop**.

Click **Create Bot**, then start the bot from the list or its details. A stopped bot refuses every signal and logs it.

## Credits

A Signal Bot costs **10 credits × its Max open deals**, however many pairs it trades. A bot with Max open deals 3 locks 30 credits while it runs. The form shows the cost in its footer, when you create a bot and when you edit one; hover it for the breakdown.

![The credit cost in the form footer, hovered: 3 × 10 per open deal, 30 in total](https://content.gainium.io/images/content/help/signal-bots__signal-bot-credits.webp)

- Long and short deals count together toward Max open deals.
- Take profit and stop loss are included. There is no charge per deal or per pair.
- Connections made through an affiliate link are free, as for every bot.
- Raising **Max open deals** on a running bot locks the extra credits at once. If your balance can't cover them, the change is refused.

See [Bot credit system](https://gainium.io/help/bot-credit-system) for how credits are locked and released.

## Set up the TradingView alert

Click the bot in the Signal Bots list to open its details, then open the **Alert message** tab. The bot's UUID and secret stay hidden until you click **Show UUID**; each time they are shown, Gainium records it in the bot's events. Then the tab has:

- **UUID**, with a copy button and a replace icon (see [Webhooks](https://gainium.io/help/webhooks#your-bots-uuid-and-secret));
- **Webhook URL**, with a copy button, and a badge that says whether the bot trades on **Paper trading** or **Live trading**;
- **Secret**, with a copy button and a replace icon (see [The bot's secret](#the-bots-secret));
- **Test pair**, when the bot holds more than one pair (see [Test before you trade](#test-before-you-trade));
- two tabs with the messages to paste into TradingView: **TradingView strategy** and **Manual actions**.

![The Alert message tab after Show UUID: the UUID, webhook URL and secret, each with its copy button, and replace icons for the UUID and the secret](https://content.gainium.io/images/content/help/signal-bots__signal-alert-uuid-secret.webp)

Below them, the messages are filled in with your bot's UUID and secret:

![The Alert message tab: the strategy alert message ready to paste into TradingView](https://content.gainium.io/images/content/help/signal-bots__signal-alert-panel.webp)

The message on the **TradingView strategy** tab looks like this, with your bot's uuid and secret filled in:

```json
{
  "uuid": "<your Signal Bot uuid>",
  "secret": "<your Signal Bot secret>",
  "action": "strategy",
  "exchange": "{{exchange}}",
  "symbol": "{{ticker}}",
  "price": "{{close}}",
  "signal_id": "{{strategy.order.id}}-{{timenow}}",
  "timestamp": "{{timenow}}",
  "strategy": {
    "order_action": "{{strategy.order.action}}",
    "prev_market_position": "{{strategy.prev_market_position}}",
    "market_position": "{{strategy.market_position}}",
    "prev_market_position_size": "{{strategy.prev_market_position_size}}",
    "market_position_size": "{{strategy.market_position_size}}",
    "order_contracts": "{{strategy.order.contracts}}"
  }
}
```

Copy it from the bot's **Alert message** tab rather than from here. The uuid tells Gainium which bot the alert is for, and the secret proves the alert is yours.

### The bot's secret

Every Signal Bot has its own secret. It shows on the bot's **Alert message** tab and is filled into every message there, right after the uuid. Every signal must include it. A signal without it is refused with "Signal secret missing"; a signal with a wrong one is refused with "Signal secret does not match". Both are logged.

The secret is never shown in the signal log: the received message shows `[redacted]` in its place.

If the secret may have leaked, click the replace icon (the circular arrows) next to it on the **Alert message** tab and confirm. The old secret stops working at once, so copy the new message into every TradingView alert of this bot, or their signals will be refused.

DCA, Combo and Grid bots can require a secret too: new bots require one from the start, and older bots can turn it on. See [Webhooks](https://gainium.io/help/webhooks#your-bots-uuid-and-secret).

### Create the alert

1. In TradingView, open the chart of a pair you want the bot to trade and add the strategy to it.
2. Open the strategy's menu (the three dots next to its name) and choose **Add alert on…**. The alert must be on the **strategy**, not on an indicator.
3. Set the condition to the strategy with **Order fills only**. With alert() function calls, TradingView sends the message written in the script's code instead of yours, and Gainium refuses it.
4. Replace the whole **Message** with the message you copied. If it contains `{{strategy.order.alert_message}}`, remove that.
5. On the **Notifications** tab, turn on **Webhook URL** and paste the bot's webhook URL: `https://api.gainium.io/trade_signal`.
6. Name the alert and click **Create**.

You need one alert per pair: an alert runs on the chart's symbol. Every alert uses the same message; `{{ticker}}` fills in the pair, and the pair is added to the bot on its first signal.

Sending webhooks needs a paid TradingView plan.

## Manual actions (for indicators and scripts)

The **Manual actions** tab gives one message per action: Enter long, Exit long, Enter short and Exit short, each with a copy button and **Send test signal**. Use one alert per action, each with its own message and the same webhook URL. TradingView fills in `{{ticker}}`; from a script, send the pair instead (`"symbol": "BTCUSDT"`).

![The Manual actions tab: one message per action, with copy buttons and Send test signal](https://content.gainium.io/images/content/help/signal-bots__signal-manual-actions.webp)

```json
{ "uuid": "<your Signal Bot uuid>", "secret": "<your Signal Bot secret>", "action": "enterLong", "symbol": "{{ticker}}", "signal_id": "{{timenow}}" }
```

| Action | What it does |
| --- | --- |
| `enterLong` | Opens a long deal on the pair. If a long is open, adds to it: by `size`, or by one more order of the order size. If a short is open, closes it first and then opens the long (when **Reverse on opposite enter** is on). |
| `exitLong` | Closes the long deal. With `size`, reduces it by that percent instead. Does nothing if no long is open. |
| `enterShort` | The same as `enterLong` for the short side. Needs **Allow short**. |
| `exitShort` | The same as `exitLong` for the short side. |

The optional `size` field is a number:

- On an **enter** that opens a new deal: the deal size, in the unit of the bot's order size. Used only when **Size from signal** is on.
- On an **enter** for a side that is already open: the amount to add, in the unit of the bot's order size.
- On an **exit**: the percent of the position to reduce. Leave it out, or send 100 or more, to close.

If the bot sizes deals as a percent of your balance, an enter on an open deal needs `size`. Without it the signal fails with "send size with the signal".

`signal_id` is optional for manual actions. Keep it: it stops a resent alert from trading twice.

## Guards

Every signal goes through these checks before anything is traded. A signal that fails one is refused, logged with the reason, and you get a notice.

- **uuid and secret.** The uuid names the bot and the bot's [secret](#the-bots-secret) must match. A missing or wrong secret is refused and logged. The alert never contains exchange keys. The uuids of the bot's internal long and short legs are refused: use the Signal Bot's uuid from its **Alert message** tab.
- **Duplicates.** `signal_id` is required for strategy alerts. A second signal with the same `signal_id` for the same pair within 24 hours is logged as **Duplicate** and trades nothing, even if the first one failed. TradingView sometimes resends a webhook; this stops it from trading twice.
- **Max signal age.** If `timestamp` is older than the bot's **Max signal age** when the signal reaches Gainium, it is refused. The reason names the lag and the limit.
- **Pairs.** The ticker must match a market on the bot's exchange and pass the bot's pair filters. Exchange prefixes (`BINANCE:`) and perpetual suffixes (`.P`, `PERP`) are removed before matching. A pair that passes is added to the bot on its first signal. See [Pairs come from the signal](#pairs-come-from-the-signal).
- **Exchange.** If `exchange` doesn't match the bot's exchange, the signal still runs and a warning is logged. This lets you use a chart from another exchange.
- **Max open deals and one deal per pair.** A signal that would open a deal above **Max open deals** is not executed. A pair never holds two deals on the same side.
- **Order per pair.** Signals for the same pair run one after another, in the order they arrive. Signals for different pairs run in parallel.
- **Running bot.** A stopped bot refuses signals. `startBot` and `stopBot` are not accepted by a Signal Bot: start and stop it from the dashboard or the API.

### How a signal closes a deal

A signal closes a deal when the strategy goes flat, in the close half of a reversal, and on an exit action (`exitLong` or `exitShort` without `size`). That close uses the bot's **Signal close execution**:

- **Market** (default) fills right away.
- **Limit** waits at the price when the signal arrived.
- **Chasing limit** follows the price until it fills.
- **Split order** closes a large position in several smaller orders.

An exit with `size` reduces the deal at market, whatever this setting is. Adds also go at market. The bot's own take profit and stop loss use their own executions, set in their sections.

### Reversals

A reversal closes the old deal, waits up to 60 seconds for the close to fill, then opens the new side. The bot never holds a long and a short on the same pair on a one-way account. Gainium answers TradingView as soon as the close is sent, so TradingView's short webhook timeout is not a problem; the open finishes in the background and lands in the signal log.

With a Limit, Chasing limit or Split order close, the close can take longer than 60 seconds. Then the new side is not opened, and the signal ends **Partial** with the reason. The strategy's next alert brings the bot back in line. A chasing limit gives up and closes at market after 35 seconds by default, so it fits inside the 60 seconds.

### Bot exits and strategy exits

If you set a take profit or stop loss, whichever exit comes first wins:

- The bot's TP or SL closes the deal while the strategy is still in the position. When the strategy later exits, the bot has nothing to close: the signal is logged as **No action**.
- If the strategy then adds to or reduces a position the bot no longer holds, the bot does nothing until the strategy's next entry. Turn on **Open when strategy already in a position** if you want the bot to open a deal to catch up instead.
- When the strategy exits first, the bot closes the deal and its TP and SL are cancelled with it.

Closing a deal by hand works the same way as a bot exit.

## Test before you trade

**Send test signal** is under each message on the bot's **Alert message** tab. It sends that message to the real webhook URL with sample values and `"test": true`. Gainium runs every guard and plans what it would do with the bot's current deals, but trades nothing.

- The result shows under the button and on the **Signals** tab with the outcome **Test**.
- A test that would be refused says "Would be refused:" and the reason.
- A test doesn't use up a `signal_id` and doesn't send notices.

The strategy test pretends the strategy went long from flat. With several pairs, pick the pair in **Test pair**. A new bot holds no pairs until its first signal adds one, so **Send test signal** stays off until then.

To test the whole chain with fills, create the bot on a [paper trading](https://gainium.io/help/paper-trading-forward-testing) account and point a real TradingView alert at it. The badge next to **Webhook URL** shows whether the bot trades on **Paper trading** or **Live trading**.

You can add `"test": true` to any Signal Bot message yourself, for example from a script.

## Review signals

A Signal Bot's details have the same tabs as every bot (Overview, Deals, Stats, Events, Settings) plus **Signals**, its signal log, and **Alert message**.

![The Signals tab: each signal with its time, action, outcome, pair, reason and lag](https://content.gainium.io/images/content/help/signal-bots__signal-log.webp)

Every signal that reaches a known Signal Bot is on the **Signals** tab, newest first, including refusals, duplicates, malformed messages and signals sent while the bot was stopped. Each row shows the time, the action with its outcome, the pair, the reason and the lag. The log keeps 30 days.

| Outcome | Meaning |
| --- | --- |
| **Executed** | Done. Every step went through and was confirmed. |
| **Partial** | Some steps didn't go through. For example, a reversal's close didn't fill within 60 seconds, so the long was not opened. |
| **No action** | Nothing to do. For example, the strategy went flat and the bot held nothing. |
| **Duplicate** | This `signal_id` was already handled for this pair. |
| **Refused** | Not accepted. The reason says which check it failed. |
| **Failed** | Accepted, but an order failed. The reason carries the exchange's message when there is one. |
| **Test** | Planned only, nothing traded. |

An opened deal counts as **Executed** only once it shows up on the bot within 30 seconds. Otherwise the row ends **Failed** or **Partial** with the reason.

Click **View Details** on a row to see everything about that signal:

![A signal's details: times, lag, signal id, plan, the deal it opened and the received message with the secret redacted](https://content.gainium.io/images/content/help/signal-bots__signal-log-drawer.webp)

- **Received**, **Signal time** and **Lag**: the lag is the time from the signal's own `timestamp` to when Gainium received it. It shows in red when it is over **Max signal age**.
- **Signal id** and **Reason**.
- **Plan**: the steps Gainium planned, in order, for example "add pair BTCUSDT to the bot", then "open long".
- **Deals**: the deals this signal opened, changed or closed. Click one to open it.
- **Received message**: the message exactly as Gainium received it, with a copy button. Check here whether TradingView filled in every placeholder. The secret shows as `[redacted]`.

To narrow the list, search by text, reason or signal id, turn on **Problems only** (refused, failed and partly executed signals), or open **Filters** for a time range (From, To), the outcome and the pair.

### Status and notifications

- **Last signal** in the bot list (a column in the table, a line on each card) shows the newest signal's pair, when it came and its outcome, for example "ETHUSDT · 6m ago · Executed".
- A red count next to the bot's name in the list, and on its **Signals** tab, shows refused, failed and partial signals since you last opened the tab. Opening the tab clears it.
- A refused, failed or partial signal also sends a bot message, and a Telegram or e-mail alert if you have them on. See [Bot notifications and Telegram control](https://gainium.io/help/bot-notifications-and-telegram-control).

![The Signal Bots list as a table: the Last signal column and a red count of unread problems next to a bot's name](https://content.gainium.io/images/content/help/signal-bots__signal-bot-list.webp)

## Troubleshooting

### The Signals tab is empty

Gainium never received the alert. Everything that reaches a Signal Bot is logged, so the problem is before Gainium:

1. Open the alert's **Log** in TradingView. If it didn't fire, the strategy hasn't placed an order since the alert was created.
2. Check that **Webhook URL** is on in the alert's Notifications tab and is exactly `https://api.gainium.io/trade_signal`.
3. Check the message's `uuid`. It must be the Signal Bot's uuid from its **Alert message** tab. A mistyped uuid can't be matched to any bot, so it appears in no log.
4. Check your TradingView plan allows webhooks.

### Refused: what the reason means

| Reason starts with | Cause | Fix |
| --- | --- | --- |
| `Signal secret missing` / `Signal secret does not match` | The message has no `secret`, or an old one (for example after the secret was replaced). | Copy the message again from the bot's **Alert message** tab into the TradingView alert. |
| The pair is unknown, filtered or blocked | The ticker matches no market on the bot's exchange, or the bot's quote currency, allow list or block list excludes it. | Move the alert to a supported chart, or change the bot's pair filters. |
| `Strategy field "market_position" is empty or was not filled` | `{{strategy.…}}` placeholders were sent as text. The alert is on an indicator, not on the strategy. | Recreate the alert from the strategy's own menu. |
| `Field "symbol" is empty`, `Field "timestamp" was not filled`, `Field "signal_id" … was not filled` | A placeholder was sent as text or the field was edited. | Copy the message again from the bot's **Alert message** tab. |
| `Strategy signal has no "strategy" block` | The message isn't the Signal Bot strategy message (often a script's alert() message). | Use **Order fills only** and paste the generated message. |
| `… lag … is over this bot's limit` | The alert reached Gainium later than **Max signal age**. | Check TradingView's alert log for delays. Raise the limit only if a late fill is acceptable for your strategy. |
| The bot is stopped or restarting | The bot wasn't running. | Start the bot. |
| `This bot does not trade the short side (Allow short is off)` | A short entry on a bot without shorts. | Turn on **Allow short**, or ignore it on a long-only bot. |
| `"Reverse on opposite signal" is off` | A manual enter for the other side while a deal is open. | Send the exit first, or turn reversing on. |
| `Field "size" must be a positive number` | `size` is empty, 0 or text. | Send a number or leave `size` out. |
| An action on a leg uuid, or `startBot` / `stopBot` | The message isn't using the Signal Bot's uuid or a Signal Bot action. | Copy the message from the bot's **Alert message** tab. |

### Failed or Partial

The signal was accepted but an order didn't go through. The reason carries the exchange's message, for example not enough balance, an order below the exchange minimum, or **Max open deals** reached. Fix the cause; the strategy's next alert brings the bot back in line.

A reversal that ends **Partial** with "did not finish in time" means the close didn't fill within 60 seconds, so the new side wasn't opened. It happens with a Limit or Split order **Signal close execution**. Use Market or Chasing limit if your strategy reverses often.

### No action when you expected a trade

Read the reason. The most common one is "Strategy is already long but the bot holds no long deal on this pair": the bot's own TP or SL, or you, closed the deal while the strategy stayed in. See [Bot exits and strategy exits](#bot-exits-and-strategy-exits).

## FAQ

### Does it work on spot and futures?

Yes. On spot, **Allow short** is off by default, so the bot follows only the long side and closes a long when the strategy turns short. On futures both sides are on by default, with the leverage and margin type from the form.

### Do I need hedge mode on my futures account?

No. A Signal Bot works on one-way and hedge-mode accounts. On a one-way account a reversal closes the old side and waits for the close before it opens the new one, so the two sides never net against each other. Unlike [hedge bots](https://gainium.io/help/hedge-bots), it never holds a long and a short on the same pair at once.

### Can one bot trade USDT and USDC pairs?

No. A Signal Bot has one quote currency, and its order size and profit are in it. A signal for a pair in another quote currency is refused. Create one Signal Bot per quote currency and point each chart's alert at the right one.

### Can the bot close with a limit order instead of market?

Yes. Set **Signal close execution** in the Signal section to Limit, Chasing limit or Split order. It applies when the strategy goes flat, to the close half of a reversal and to a full exit action. A reversal opens the new side only after that close fills, so a close that doesn't fill within 60 seconds leaves the bot flat until the next signal. See [How a signal closes a deal](#how-a-signal-closes-a-deal).

### Can it use DCA orders or a DCA ladder?

Not in this version. A Signal Bot opens one order per entry and adds only when the strategy adds. For a DCA ladder started by webhook, use a DCA bot with [webhooks](https://gainium.io/help/webhooks). For one position per pair that grows with every signal, see [Single position per pair](https://gainium.io/help/single-position-per-pair).

### How is this different from reversing a bot or the two-bot webhook setup?

[Reverse futures bot direction](https://gainium.io/help/reverse-futures-bot-direction) flips a bot's direction once, by hand. The two-bot setup in [Webhooks](https://gainium.io/help/webhooks#reversing-a-position-long--short-and-back) needs a long and a short bot and a payload written into the strategy for every order. A Signal Bot does both sides from one alert and waits for the close before it opens.

### Can a Signal Bot be backtested?

No. It has no entry logic of its own. Backtest the strategy in TradingView, then run the bot on a paper account.

### Coming from 3Commas or Altrady

You don't need to translate your old messages field by field: replace them with the one message from the bot's **Alert message** tab. If you send signals from your own script, this table maps the common fields.

| 3Commas Signal Bot | Altrady | Gainium Signal Bot |
| --- | --- | --- |
| `secret` + `bot_uuid` | `api_key` + `api_secret` | `uuid` + `secret` of the Signal Bot. No exchange keys in the message. |
| `enter_long` / `exit_long` | `open` / `close` | `enterLong` / `exitLong` |
| `enter_short` / `exit_short` | `open` / `close` on the short side | `enterShort` / `exitShort` (needs **Allow short**) |
| Swing trade (an opposite entry reverses) | `reverse` | `enterShort` while a long is open, with **Reverse on opposite enter** on. Or a strategy alert. |
| Multiple entries | `increase` | `enterLong` again while the long is open, optional `size` |
| Partial close | `reduce` (percent of the position) | `exitLong` with `size` = percent |
| `tv_instrument` | `symbol` | `symbol` (`{{ticker}}` works) |
| `timestamp` + `max_lag` | — | `timestamp` + the bot's **Max signal age** |
| — | `signal_id` | `signal_id` |
| Amount in the message | Amount in the message | `size`. For new deals only with **Size from signal** on. |
| Comment codes from `{{strategy.order.comment}}` | — | Not needed: `action: strategy` reads the strategy's position |

Take profit and stop loss come from the bot's settings, not from the message.

### Related

- [Webhooks](https://gainium.io/help/webhooks) for DCA, Grid and Combo bots
- [Order execution](https://gainium.io/help/order-execution)
- [Paper trading](https://gainium.io/help/paper-trading-forward-testing)
- [Hedge bots](https://gainium.io/help/hedge-bots)
