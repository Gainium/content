# Shot list — help article `docs/help/signal-bots.md` (Signal Bots, spec 347)

Kept in `docs/help/_shots/` on purpose: every `*.md` directly in `docs/help/` is parsed as a help
article, and a file without front matter is logged as an error on every content reload.

How to shoot: use the `gainium-docs-screenshots` skill (demo account, paper mode, dark theme). The
demo account needs the `SignalBots` role on cloud (or shoot on the self-hosted/local stack, where it
is ungated). Save as `docs/images/help/signal-bots__<id>.webp` and replace each
`<!-- SCREENSHOT: <id> … -->` marker in the article with
`![<alt>](https://content.gainium.io/images/content/help/signal-bots__<id>.webp)`.
Blur every uuid (webhook messages carry the bot's only credential).

Set-up state for shots 2–6: one futures Signal Bot on a paper account, pairs BTCUSDT + ETHUSDT,
Allow short on, started; send a few signals with `POST /trade_signal` first so the log holds an
Executed, a No action, a Refused (pair not in the bot) and a Test row, and leave one problem unread.

| # | id | Route / state | What to capture |
|---|----|---------------|-----------------|
| 1 | `signal-bot-form` | `/signal/new`, futures paper account selected | Whole form: Main, Entry (Leverage, Margin type visible), Exit, Signal behaviour. Empty name. |
| 2 | `signal-alert-panel` | `/signal/<id>`, Alert message card, tab "TradingView strategy" | Webhook URL + copy button, strategy message (uuid blurred), "Send test signal" with a result under it. Paper trading badge visible. |
| 3 | `signal-log` | `/signal/<id>`, tab "Signal log" | Table with mixed outcomes (Executed, No action, Refused, Test), outcome filter, pair filter, "Problems only" switch. |
| 4 | `signal-log-drawer` | `/signal/<id>`, Signal log, click the Executed (or Refused) row | Drawer: Received, Signal time, Lag, Signal id, Reason, plan steps, Deals links, Received message with copy button (uuid blurred). |
| 5 | `signal-bot-list` | `/signal` | List with the "Last signal" column and an unread-problems badge on one bot. |
| 6 | `tv-strategy-alert` | TradingView (not Gainium), Create alert on a strategy | Condition = the strategy, "Order fills only", message box holding the Signal Bot message (uuid blurred). Annotate the condition and message. |
| 7 | `tv-alert-webhook` | TradingView alert dialog, Notifications tab | "Webhook URL" checked with `https://api.gainium.io/trade_signal`. |

Optional, if space allows in the "Manual actions" section: `signal-manual-actions` —
`/signal/<id>`, Alert message card on the "Manual actions" tab, four messages with copy buttons.
