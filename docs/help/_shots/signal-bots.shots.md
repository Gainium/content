# Shot list — help article `docs/help/signal-bots.md` (Signal Bots, spec 347)

Kept in `docs/help/_shots/` on purpose: every `*.md` directly in `docs/help/` is parsed as a help
article, and a file without front matter is logged as an error on every content reload.

How to shoot: `gainium-docs-screenshots` skill, dark theme, paper mode, dev chrome hidden. Until
Signal Bots are deployed, shoot on the local stack (`SHOT_BASE=http://localhost:7500`, the
Local-Frontends checkout, a demo user with the `SignalBots` role). Files are
`docs/images/help/signal-bots__<id>.{png,webp}`, embedded as
`![<alt>](https://content.gainium.io/images/content/help/signal-bots__<id>.webp)`.

**Blur every uuid and every secret** (the uuid and secret together are the bot's only
credential). The 2026-12-02 shots replaced each uuid/secret in the DOM with random characters
of the same length before blurring, so nothing is recoverable, and showed the webhook URL as the
cloud value `https://api.gainium.io/trade_signal` (the local stack prints `localhost:7503`).

Set-up state: one futures Signal Bot "SuperTrend 4h" on a one-way paper account, max open deals 3,
quote USDT, block list XRPUSDT, started; signals sent with `POST /trade_signal`: BTC open (pair
added), ETH open (pair added), BTC add, the BTC add resent (Duplicate), XRPUSDT (Refused, block
list), SOL flat (No action), ETH close, one test signal. The refused one leaves the unread badge.

| # | id | Route / state | What it shows |
|---|----|---------------|---------------|
| 1 | `signal-sidebar` | `/signal`, sidebar pinned, Signal Bots › opened | The menu entry with + and the list of Signal Bots. Cropped above test-bot rows. |
| 2 | `signal-bot-form` | `/signal/new`, futures paper account, name + max open deals 3, margin Isolated, leverage 3 | Form panel: Basic (cost chip ringed), Pairs, Entry, Take Profit, Stop Loss, Signal behaviour. |
| 3 | `signal-bot-credits` | `/signal/new`, hover the cost chip | "Credits cost: 3 × 10 per open deal = 30". |
| 4 | `signal-alert-panel` | bot drawer → Alert message, TradingView strategy tab | Webhook URL + Paper trading badge, Secret (blurred) with Regenerate secret ringed, Test pair, strategy message (uuid/secret blurred), Send test signal. |
| 5 | `signal-manual-actions` | bot drawer → Alert message → Manual actions | The four action messages with copy and Send test signal. |
| 6 | `signal-log` | bot drawer → Signals | Test, Executed, No action, Refused, Duplicate rows; search, Problems only, Filters. |
| 7 | `signal-log-drawer` | Signals → View Details on the first BTC open | Times, lag, signal id, plan (add pair, open long), deal link, received message with `[redacted]` secret (callout). |
| 8 | `signal-bot-list` | `/signal`, Table, search "SuperTrend" | Last signal column and the unread-problems badge, both ringed. |

TradingView dialog shots (`tv-strategy-alert`, `tv-alert-webhook`) were dropped: the only
TradingView alert images in this repo show an indicator's menu and the pre-2024 dialog with a DCA
`startDeal` message, not a strategy alert with "Order fills only" and the Notifications tab. The
article keeps the steps as text. Add real captures only from a real TradingView session.
