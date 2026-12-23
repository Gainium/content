---
id: 1045
name: Automations
slug: automations
description: >-
  Run actions automatically when market, account, bot or webhook conditions are met:
  start or stop bots, open or close deals, set global variables, send
  notifications or webhooks.
createdAt: '2026-10-11T00:00:00.000Z'
updatedAt: '2026-12-23T00:00:00.000Z'
publishedAt: '2026-10-11T00:00:00.000Z'
locale: en
categories:
  - platform
  - walkthrough-guides
difficulty: intermediate
tags:
  - automation
  - bot
  - notifications
tldr: >-
  An automation runs actions when its conditions become true. Conditions can
  be price, indicators, your Gainium P&L today, the screener, the Fear & Greed
  Index, an incoming webhook, your own Telegram command, an exchange balance
  or an event of one of your
  bots (deal started or closed, bot started or stopped), combined in groups
  with ANY/ALL and AND/OR. Actions start or stop bots, open or close deals,
  panic close the account, send notifications or webhooks, or set global
  variables. The fire mode (Re-arm, Once or Cooldown) decides how often it can
  run. It costs 10 credits plus 1–2 per condition and 2 per action
  (notifications are free), locked only while the automation is active.
  Automations are available to all Gainium Cloud users, in beta.
---

> **Beta.** Automations are available to all Gainium Cloud users. Automations are in beta. Don't rely on them yet for critical risk management such as stop-losses. Things may change while we [collect feedback](https://gainium.io/help/feedback-bug-reporting).

An **automation** is a rule you write once and Gainium keeps watching for you: **When** something happens, **Then** do something. For example:

- When BTC crosses above 70,000, send me a Telegram message.
- When RSI on the 1h chart drops below 30 on any of my three coins and the Fear & Greed Index is under 25, start my DCA bot.
- When my TradingView alert fires, stop my grid bot and close its deals.
- When my long DCA bot closes a deal, start a deal on my short bot.

Each automation has three parts:

| Part | What it does |
|---|---|
| **When** | One or more conditions, grouped with ANY/ALL and AND/OR |
| **Then** | One or more actions, run in order (up to 3 on Free, 10 on paid plans) |
| **Fire** | How often it may run: Re-arm, Once or Cooldown |

Every automation is either **paper** or **live**. The list follows the dashboard's paper/live mode, and each action that touches a bot also says whether it targets a paper or a live bot.

![The Automations page: each automation with its status, conditions, actions, last firing and credit cost](https://content.gainium.io/images/content/help/automations__list.webp)

## Creating an automation

1. Open **Automations** in the sidebar and click **New**.
2. Give it a name and choose paper or live.
3. Under **When**, add your conditions (see below).
4. Under **Then**, add your actions.
5. Under **Fire**, choose how often it may run.
6. Click **Check now** to see what it would do right now, without running anything.
7. Click **Create automation**. It saves the automation and starts it. Afterwards, **Save** keeps your edits and **Start** / **Stop** turns it on or off (also in the ⋯ menu of the list).

Credits are locked when you activate it and released when you pause it. The cost is shown in the builder footer while you edit.

![The automation builder: a price condition with its live value, a Notify action, the fire mode, and the cost and Check now in the footer](https://content.gainium.io/images/content/help/automations__builder.webp)

## Conditions (When)

Each condition shows its live value next to it, with a dot: **green** when it's true, **grey** when it's false and **amber** when Gainium doesn't know yet (hover the dot to see why). An automation only fires when the whole When section is **true**. If Gainium can't tell — the data is missing or too old — it waits rather than guessing.

### Price

Compare the live price of a pair on an exchange to a value: **greater than**, **less than**, **crosses up** or **crosses down**.

- Prices are live. If no new price has arrived for 5 minutes, the condition becomes unknown until prices flow again.
- Price conditions have no paper/live setting, because paper bots trade on real prices too.

### Indicator

Compare an indicator on one or more coins, using the same indicator editor as your bots. Automations support **the same indicators as bot conditions, with the same options** — percentile, trend filter, keep condition for N bars, moving average versus another moving average, cross oscillator and the rest — and they are evaluated exactly the way your bots evaluate them. When a new indicator becomes available for bots, it is available here too.

That includes **smoothing** on oscillators such as RSI, [CCI](https://gainium.io/indicators/cci) or MFI: set **Smoothing** to a moving average and **Compare** to *Smoothed line vs value* or *Line vs smoothed line*, exactly as in a bot. See [Indicator Smoothing](https://gainium.io/help/indicator-smoothing).

![An RSI indicator condition in the automation builder, smoothed with an EMA 14 and tested with Lower than 30](https://content.gainium.io/images/content/help/automations__indicator-smoothing.webp)

Two bot conditions are not available, because they need a running bot: **unrealized P&L** (it reads the bot's open deals) and **trading session**.

- Indicators are checked on **closed candles**, the same way your bots check them, so most conditions need two closed candles before they have a result.
- Add several coins and choose **any** (one coin is enough) or **all** (every coin must match).
- If no new candle arrives for three candle lengths, the condition becomes unknown.
- ADR always uses daily candles, whatever timeframe you choose.

### Gainium P&L today

Compare your **realized** profit for today, in USD, to a value (greater than or less than; it can be negative). Choose paper or live.

- "Today" is the **UTC day**: it starts at 00:00 UTC, whatever your time zone.
- It counts only profit from deals of your **Gainium bots**, not trades you made elsewhere.
- It updates about once a minute, and right after an automation closes a deal.

Example: *When my paper P&L today is greater than 50, send me a Telegram message.*

### Screener

Use the [screener](https://gainium.io/help/master-the-screener-for-volatility-volume-and-breakout-trading) as a condition. Add up to 5 numeric filters (price, price change over 1h / 24h / 7d / 30d / 1y, market cap, market cap change over 24h, market cap rank, volume, volume change, distance from all-time high or low, volatility, sentiment, liquidity score). All filters must hold. Then choose:

- **Coin matches** — a specific coin passes all filters;
- **At least N coins match**;
- **At most N coins match**.

Screener results refresh every 5 minutes.

### Fear & Greed Index

Compare the crypto Fear & Greed Index (0 = extreme fear, 100 = extreme greed): greater than, less than, crosses up or crosses down.

- The index is **daily**: there is one new reading a day, so this condition changes at most once a day.
- A cross compares today's reading with the previous day's: it happens when today's value is on the other side of your value from yesterday's.
- If no new daily reading has arrived for about 36 hours, the condition becomes unknown.

### Incoming webhook (paid plans)

Fire an automation from TradingView or any other tool that can send a web request.

- After you save, the condition shows your automation's **webhook URL** with a copy button. Before the first save it says *URL appears after saving*.
- A call to that URL makes the condition true for a **window** you choose: 1 to 1,440 minutes, 15 by default. This lets it combine with slower conditions — for example, "webhook received in the last 15 minutes AND RSI below 30".
- Optional **event name**: the condition only counts calls whose JSON body has `"event"` set to that name. One automation can have several webhook conditions listening for different events on the same URL.
- **Keep the URL private.** If it leaks, click **Regenerate**: you get a new URL and the old one stops working immediately.
- **Secret.** A new automation's webhook requires a secret: every call must include it in its JSON body, for example `{"event": "breakout", "secret": "<secret>"}`. A call without it, or with a wrong one, is refused with HTTP 401. The secret has show, copy and replace buttons; replacing it makes the old one stop working at once. Automations created before December 2026 don't require one until you click **Require secret** (this can't be turned off). Without a secret, anyone who has the URL can trigger the condition.

![An incoming webhook condition that requires a secret: the webhook URL and the hidden secret, each with its buttons](https://content.gainium.io/images/content/help/automations__webhook-secret.webp)
- **Every new call counts.** A repeated alert fires a *Re-arm* automation again — even when it arrives while the window of the previous call is still open, or right as it closes — as long as the rest of the rule is true and it is what makes the rule true. (If another condition in an ANY/OR already kept the rule true, the call changes nothing.)
- Calls are accepted only while the automation is active. Each URL accepts up to 30 calls a minute.
- A message that looks like JSON but isn't valid (a missing quote, a trailing comma) is refused with the error *Invalid JSON body* instead of being counted. Plain-text messages are fine: they count as a call without an event name.

**TradingView example**

1. Create an automation with an incoming webhook condition and the event name `breakout`. Save it and copy the webhook URL.
2. In TradingView, create an alert. On the **Notifications** tab, tick **Webhook URL** and paste the URL.
3. In the alert **Message**, enter:

```json
{"event": "breakout", "secret": "<your automation's secret>"}
```

4. Activate the automation. When the alert fires, the condition is true for its window.

If you leave the event name empty, any call to the URL counts, whatever the message.

![An incoming webhook condition after saving: how long it stays true, the event name, and the webhook URL with Copy and Regenerate](https://content.gainium.io/images/content/help/automations__webhook-condition.webp)

### Telegram command (paid plans)

Create your own command for the Gainium bot in Telegram. For example, `/night` stops your bots, or `/buy` starts a deal, but only while BTC is below 60,000.

- **Command** is what you send to the bot: 1 to 32 letters, digits or underscores, starting with a letter. Names Gainium already uses, such as `/status`, can't be taken, and each name belongs to one automation.
- **What it does** is the text shown next to the command in the bot's `/` menu.
- An automation can have one Telegram command.

![A Telegram command condition with the command /night and the text shown in the Telegram menu](https://content.gainium.io/images/content/help/automations__telegram-command.webp)

When you send the command:

1. Gainium checks the other conditions. If one isn't met, nothing runs and the bot tells you which one, with its current value.
2. The bot lists what is about to happen, with **Confirm** and **Cancel**. The buttons work once, for 60 seconds. A command that only sends notifications runs without asking.
3. After you confirm, Gainium checks the conditions again, runs the actions and answers with the result of each one.

Good to know:

- A command counts only at the moment you send it. It never waits for the other conditions to come true later.
- It works in the Gainium bot and in [your own Telegram bot](https://gainium.io/help/bot-notifications-and-telegram-control) for the whole account. It doesn't work in groups or in a Telegram bot connected to a single trading bot.
- It takes no values: `/buy BTC 100` is refused. Send only `/buy`.
- **Anyone with access to your Telegram can run it.** The switch *Allow Telegram commands that change this bot* doesn't apply here, because you chose the bot and the action yourself.
- Commands of paused automations disappear from the menu and answer *switched off*.

### Exchange balance (paid plans)

Compare a balance on one of your exchange connections to a value: choose the asset (for example USDT), **free** or **total** (free plus locked in orders), and greater than or less than. Choose paper or live.

- Automations use the balance Gainium last received from your exchange. They never ask your exchange for a fresh balance.
- **Stale data never triggers.** If the balance is more than 30 minutes old, the condition becomes unknown and the automation waits.
- If an old balance is the only thing stopping your automation from firing, you get a notification (at most once a day) asking you to open **Portfolio**, which refreshes your balances.
- If you don't hold the asset at all and the rest of that connection's balances are fresh, the balance counts as 0.

### Bot event

Fire an automation when one of your own **DCA or Combo bots** does something:

- **Deal started**
- **Deal closed**
- **Bot started**
- **Bot stopped**

Choose the bot (paper or live, matching the automation) and tick one or more events. Any ticked event counts.

- Like an incoming webhook, a bot event is a **moment**: the condition stays true for a **window** you choose, 1 to 1,440 minutes, 15 by default. That lets it combine with other conditions — for example, "bot A closed a deal in the last 15 minutes AND RSI on BTC is below 30".
- **Every new event counts.** With *Re-arm*, each deal the bot closes can fire the automation again, even while the window of the previous one is still open.
- Events are counted only while the automation is active. Events from before you turned it on don't count.
- The bot doesn't need an outgoing webhook set up. Gainium passes the event to your automations internally.
- Grid bots and [hedge bots](https://gainium.io/help/hedge-bots) can't be used as the source yet.

**Chaining bots.** This is how to make one bot start or stop another: add a Bot event condition for bot A and a **Start deal**, **Start bot** or **Stop bot** action for bot B. To keep chains from looping:

- An automation can't act on a bot that triggers it. *When bot A closes a deal → start a deal on bot A* is refused when you save (the bot's own settings already cover restarting deals).
- An automation can't be turned on if it would close a loop through your other active automations — for example, *A → B* is active and you try to turn on *B → A*. You'll see *This would make a loop*.
- The [safety caps](#safety-caps) still apply to every action an automation runs.

> **Why not an outgoing bot webhook?** A bot's outgoing webhook can't call Gainium's own servers, including another bot's webhook URL — the delivery log shows *Destination not allowed*. That is a security restriction. Use a Bot event condition instead.

## Groups: ANY / ALL and AND / OR

Conditions live in **groups**:

- Inside a group, choose **ANY** (at least one condition is true) or **ALL** (every condition is true).
- Between groups, one switch chooses **AND** (every group is true) or **OR** (at least one group is true).

There is one level of grouping: groups can't contain other groups. That still covers most rules. For example, *(BTC above 70,000 **OR** ETH above 4,000) **AND** (Fear & Greed below 80)* is two groups — ANY and ALL — joined with AND.

If a condition is unknown, Gainium only fires when the result is certain anyway. "True OR unknown" is true; "true AND unknown" waits.

## Crosses, webhooks and bot events are moments

Most conditions are states — "price is above 70,000" stays true while it's above. **Crosses**, **incoming webhooks** and **bot events** are moments, so each one stays true for a short window to let it combine with other conditions:

| Condition | Stays true for |
|---|---|
| Price cross | 1 minute after the cross |
| Indicator signal | Until one more candle has closed, as in bots (longer with **keep condition for N bars**) |
| Fear & Greed cross | Until the next daily reading replaces it (about a day) |
| Incoming webhook | The window you set (1–1,440 minutes) |
| Bot event | The window you set (1–1,440 minutes) |
| Telegram command | Only the moment you send it |

A price cross needs Gainium to see the price on both sides of your value. Right after an automation is activated, the first price doesn't count as a cross.

## Actions (Then)

Actions run one after another, in the order you list them. If one fails, the rest still run, and the result of each is saved in the history.

| Action | What it does |
|---|---|
| **Start bot** | Starts a DCA, Combo or Grid bot |
| **Stop bot** | Stops a bot. Choose what happens to its deals: leave them open (DCA and Combo only), cancel, close by limit or close by market |
| **Start deal** | Opens a deal on a DCA or Combo bot. For a multi-pair bot, choose the pair |
| **Close deal** | Closes all, the oldest or the newest open deal of a DCA or Combo bot, by limit, by market or by cancelling |
| **Panic close** (paid plans) | Stops every bot, closes every deal and position, and sells all coins to a stablecoin. See [below](#panic-close) |
| **Notify** | Sends a Telegram and/or email message, in your own words |
| **Outgoing webhook** | Sends a request to a URL of your choice |
| **Set global variable** | Sets one of your [global variables](https://gainium.io/help/global-variables) to a new value. Bots that use it pick up the change |

**Paper or live.** Each bot action says whether it targets a paper or a live bot, and you can only pick bots of that kind. Global variables are shared between paper and live, so setting one affects both.

**Notify.** Click the **Default** button next to *Message* to edit the message. It opens the same editor as the message templates in **Settings → Notification Preferences**: Markdown formatting, a preview, **Send test** (to your Telegram) and a **Variables** menu. The message starts as `Automation "%automationName%" fired`; change it or replace it. What you write is exactly what is sent — no title is added. The email subject is its own field (shown when Email is chosen). If you clear the message, the starting text is sent.

Messages go to the channels you choose in the action, as long as they're connected to your account (see [Telegram notifications](https://gainium.io/help/telegram-notifications)). There's no separate "automation fired" setting: a Notify action is how you choose to hear about a firing, and it decides its own channels. The history shows whether each channel delivered: if one couldn't (for example Telegram isn't connected, or the Gainium bot was blocked), the action is marked *Partial* — or *Failed* if none could — with the reason.

**Automation notifications.** Besides Notify actions, Gainium tells you when an automation is paused for you and when an old balance is holding one back. Choose Telegram and/or [email](https://gainium.io/help/not-receiving-emails-from-gainium) for each in **Settings → Notification Preferences**, under **Automations**. Both are on by default.

### Panic close

[Panic close](https://gainium.io/help/panic-close) takes your whole paper or live account to a stablecoin. Choose the stablecoin and the exchanges.

![The Panic close action: the stablecoin, the exchanges and the warning](https://content.gainium.io/images/content/help/panic-close__automation-action.webp)

A warning appears each time you pick the action, and every save asks you to type **PANIC**. It doesn't ask you again when it fires, except from a [Telegram command](#telegram-command-paid-plans), where the bot waits for your **Confirm**. The fire mode is always **Once**. It can't be combined with *Start bot* or *Start deal*, or with a *Bot event* condition.

### Webhooks and variables

**Outgoing webhook.** The URL must use `https` on the standard port (443). The body is optional (up to 4 KB): leave it empty to send a JSON summary (automation name and id, time, paper/live and the condition values), or write your own JSON. Calls to private or internal addresses are refused, and so is a URL that points back at an automation webhook, so automations can't loop through each other.

**Variables.** A Notify message and a webhook body use the same variables as the notification templates, written `%name%` and inserted from the **Variables** menu:

| Variable | Value |
|---|---|
| `%automationName%` | The automation's name |
| `%automationMode%` | `Paper` or `Live` |
| `%time%` | When it fired (UTC) |
| `%automationId%` | The automation's id |
| `%condition…%` | One per condition: its live value when the automation fired. The menu lists each condition by what it checks, e.g. *Condition 1: BTCUSDT > 70,000* |

A variable that doesn't exist (for example one for a condition you deleted) is refused when you save. A condition without a value (an indicator on several coins, a webhook that hasn't been called) is left empty — `null` in a webhook body. In a webhook body, values are escaped so the JSON stays valid.

**[Hedge bots](https://gainium.io/help/hedge-bots)** can't be used in actions yet.

## Fire modes

The fire mode decides what happens after an automation fires.

| Mode | Behaviour |
|---|---|
| **Re-arm** (default) | Fires when the conditions become true, then waits until they're false again before it can fire the next time. The badge shows *Waiting to re-arm* in between. A new incoming-webhook call or bot event counts as becoming true again, so repeated alerts and events aren't lost |
| **Once** | Fires one time, then pauses itself and releases its credits |
| **Cooldown** | Fires whenever the conditions are true, but at most once per cooldown period you set (at least 60 minutes on Free, 1 minute on paid plans). The badge shows *Cooling down* in between |

An "unknown" result never counts as false, so it never re-arms a Re-arm automation.

With a [Telegram command](#telegram-command-paid-plans), *Re-arm* runs every time you send it, *Once* runs it one time and then pauses the automation, and *Cooldown* refuses it until the cooldown has passed.

If the conditions are **already true when you activate** an automation, it fires straight away. That's intentional: you turned it on now. Editing an active automation also starts it fresh, so it can fire again right after you save.

## Check now and history

**Check now** evaluates the automation (or the unsaved draft) right now and shows:

- the live value and result of every condition;
- whether it would fire, and if not, why (not true, waiting to re-arm, cooling down, daily cap reached or paused);
- whether every action's bot or variable is still available to it.

Nothing is executed and nothing is saved. A condition you just added may show *warming up* for a moment while Gainium starts watching its data. You can run up to 10 checks a minute.

![Check now: the condition is true, but the automation would not fire because it is paused; the Notify action is ready](https://content.gainium.io/images/content/help/automations__check-now.webp)

**History** (from the automation's menu) lists every firing for the last 90 days: when it fired, the value of each condition at that moment and the result of each action. When a firing was blocked by a daily cap, it's listed once that day as *skipped*.

![History: one firing, with the price at that moment and the result of the Notify action](https://content.gainium.io/images/content/help/automations__history.webp)

## Limits

Every paid plan has the same automation limits, including trials.

| | Free | Paid |
|---|---|---|
| Active automations | 2 | 25 |
| Saved automations (active or paused) | 10 | 100 |
| Conditions per automation | 3 | 20 |
| Groups per automation | 2 | 5 |
| Actions per automation | 3 | 10 |
| Coins per indicator condition | 3 | 20 |
| Shortest indicator timeframe | 1h | 5m |
| Shortest cooldown | 60 minutes | 1 minute |
| Firings per day (whole account, UTC day) | 20 | 200 |
| Firings per day (one automation) | 50 | 50 |
| Conditions | Price, indicator, Gainium P&L, screener, Fear & Greed, bot event | All, plus incoming webhook, Telegram command and exchange balance |
| Actions | Notify, start bot, stop bot | All, plus start/close deal, panic close, outgoing webhook and set global variable |

An indicator condition counts as one condition however many coins it watches.

## Credits

Like bots, automations lock [credits](https://gainium.io/help/bot-credit-system) while they're active and release them when paused. Paper and live automations cost the same.

| | Credits |
|---|---|
| Base, per automation | 10 |
| Price, Gainium P&L, Fear & Greed, incoming webhook, Telegram command or bot event condition | 1 each |
| Screener or exchange balance condition | 2 each |
| Indicator condition | 2 per coin |
| Notify action | 0 |
| Any other action | 2 each |

**Example 1 — price alert.** BTC crosses up 70,000 → Telegram message.
10 + 1 (price) + 0 (notify) = **11 credits**.

**Example 2 — buy the dip.** RSI 1h below 30 on 3 coins (any) AND Fear & Greed below 25 → start a DCA bot and notify.
10 + 6 (indicator, 3 coins × 2) + 1 (Fear & Greed) + 2 (start bot) + 0 (notify) = **19 credits**.

**Example 3 — bot chain (paid).** Bot event (bot A closed a deal) → start a deal on bot B.
10 + 1 (bot event) + 2 (start deal) = **13 credits**. On Free, use *Start bot* instead of *Start deal*.

**Example 4 — TradingView exit (paid).** Incoming webhook → stop a bot, close its deals and set a global variable.
10 + 1 (webhook) + 2 + 2 + 2 = **17 credits**.

The builder shows the cost as you edit and turns red if your available credits can't cover it.

**When you don't have enough credits:**

- **Activating:** the automation stays paused and you see how many credits are needed and how many are available.
- **Editing an active automation:** the difference is locked when you save. If you can't cover it, the edit isn't saved and the previous version keeps running.
- **Your credits drop** (for example when your plan renews or changes): Gainium pauses automations **before** it stops any bot — paper automations first, then the most recently activated — until your locked credits fit your balance. They show *Paused – credits*.

## When automations pause themselves

An automation never deletes itself, and it never resumes on its own. Once you've fixed the cause, turn it back on with **Start** (in the builder or the list's ⋯ menu); activating checks your limits and credits again.

| Badge | Why |
|---|---|
| **Paused** | You paused it, a *Once* automation has fired, or a [panic close](https://gainium.io/help/panic-close) switched it off because it starts bots or deals |
| **Paused – inactive** | Free account with no login for 30 days |
| **Paused – plan limit** | Your plan changed and the automation uses paid-only features or exceeds a limit |
| **Paused – credits** | Its credits couldn't stay locked |
| **Error** | Repeated action failures, the safety limit below, or a bot or variable an action uses is no longer available |

Hover the badge to see the exact reason. You also get a notification when an automation is paused for you.

**Free accounts: 30 days of inactivity.** If you're on the Free plan and haven't logged in for 30 days, your active automations are paused, together with the bots that stop for inactivity. We email you before it happens; logging in keeps everything running.

**Moving to the Free plan.** Automations that use paid-only conditions or actions, or exceed a Free limit, are paused. If you still have more than 2 active, the 2 you activated earliest keep running. Upgrading again doesn't resume them automatically.

## Safety caps

These protect your account from runaway rules, including automations that trigger each other:

- **Daily caps:** see *Firings per day* in the limits table. A capped firing isn't lost — the automation stays armed and fires when the cap resets at 00:00 UTC, if its conditions are still true. A Telegram command is refused instead, and the bot says why.
- **No bot loops:** an automation can't act on a bot that triggers it through a Bot event condition, directly or through your other active automations (see [Bot event](#bot-event)).
- **Same target, once a minute:** the same bot, deal, variable or webhook URL is acted on at most once every 60 seconds, even if several automations ask for it. Notify actions are exempt.
- **60 actions per hour:** your account runs at most 60 actions an hour across all automations (notifications and panic close don't count). If an automation has 3 firings in a row where every action was over this limit, it's paused with *Error*.
- **Failing actions:** if an automation has 5 firings in a row where every action failed, it's paused with *Error*.
- **Missing targets:** if a bot is deleted or a variable removed, the automation pauses the first time an action tries to use it. If the exchange connection of a balance condition is removed, that condition becomes unknown instead.

## FAQ

### Why didn't my automation fire?

Open **Check now** — it usually tells you. The common reasons:

- **A condition is unknown.** Its data is missing or too old: no price for 5 minutes, no new candle, no new daily Fear & Greed reading for about 36 hours, or a balance older than 30 minutes. Gainium waits instead of firing on old data. For balances, open **Portfolio** to refresh them.
- **It's waiting to re-arm.** A *Re-arm* automation fired earlier and its conditions haven't been false since.
- **It's cooling down.** A *Cooldown* automation fired less than one cooldown ago.
- **A daily cap was reached.** Check the history for a *skipped* entry.
- **It's paused.** Check the badge — inactivity, plan limit, credits or an error can pause it.
- **The cross was too quick or too early.** A cross is a moment. If your other conditions weren't true within its window, the whole rule wasn't true. A price cross also needs a price on each side after you activate.
- **Not enough credits.** It couldn't be activated, or it was paused when your credits dropped.

### It fired as soon as I turned it on. Is that a bug?

No. If the conditions are already true when you activate (or save an edit to) an automation, it fires on its first check.

### My webhook call returned an error.

Check the URL is the current one (did you regenerate it?), that the message carries the current `secret` (a missing or wrong one returns HTTP 401), and that the automation is active — calls to a paused automation are refused. *Invalid JSON body* means the message looks like JSON but doesn't parse — check the quotes and commas. If you set an event name, the message must be JSON with a matching `"event"`; other calls are accepted but don't trigger that condition.

### Can one bot start another bot?

Yes, with a [Bot event](#bot-event) condition: *When bot A closes a deal → start a deal on bot B*. Pointing bot A's outgoing webhook at bot B's webhook URL doesn't work, because outgoing webhooks can't call Gainium's own servers.

### Can an automation trade on its own?

Only through your bots. Automations start and stop bots and open and close their deals; they don't place orders by themselves. The one exception is [Panic close](https://gainium.io/help/panic-close), which also closes positions and sells coins your bots didn't buy.

### Does a paper automation use real credits?

Yes, paper automations lock credits just like paper bots.
