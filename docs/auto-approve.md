# Auto-approve (per account, trusted only)

Auto-approve clicks **Allow** on muse.ai approval cards for you —
but only within narrow, explicit bounds. It exists so a trusted,
routine approval does not stall an agent run while you are away,
without turning into "approve everything".

Concept inspired by homieyangg/muse-auto-approve (MIT); the
implementation and UI here are original.

## Rules

- **Off by default, per account.** Every account starts off,
  including accounts created before this feature and accounts
  restored from a backup (a backup never arrives switched on).
  Turning it on for an account requires accepting an explicit
  warning the first time; the backend refuses the first enable
  without that acknowledgement.
- **Trusted only.** A card is clicked only when at least one of
  these is on that account's trust list:
  - the **site** named on the card (exact host, e.g. `example.com`),
  - the **action category** derived from the card text (fixed list
    below), or
  - the **current chat** (its muse.ai path).
- **Smart mode (opt-in, DWYOR)** auto-approves only low-risk
  tiers without a trust entry: open-site, download, and
  `connector-read`. Connector writes, sending, posting, and
  uploading still need trust; destructive and money cards always
  wait.
- **Unknown cards are never clicked.** They appear in the decision
  inbox (bell badge) with one-tap buttons — *Trust this site /
  this action / this chat*. Saving trust also clicks a waiting
  card that just became trusted; later matching cards proceed on
  their own.
- **Money cards are never auto-clicked**, trusted or not: any card
  whose text contains checkout / buy / purchase / pay / payment /
  order / price / cart / billing / invoice / subscribe wording —
  or the Indonesian equivalents (beli, pembelian, bayar,
  pembayaran, harga, keranjang, tagihan, langganan, transaksi, …)
  — or a currency amount (`Rp 150.000`, `$12`, `50 ribu`) is left
  for you, with no trust buttons in the inbox.
- **One click per card.** A card that was auto-clicked is never
  clicked again in the same session, even if it stays on screen.
- **Gates.** No click and no pending card while the account is
  sleeping, the app is locked (desktop), or the route is
  fail-closed blocked. Trust lists never leak between accounts:
  the account identity comes from the webview itself, never from
  page data, and the chat identity comes from the webview's own
  URL.
- **Log.** Every confirmed auto-click is logged locally (time,
  account, site/action/chat, card summary, what matched), capped
  at 200 entries. View and clear it in the account sheet
  (desktop) or the account's auto-approve dialog (Android).
  Deleting an account deletes its log entries.

## Action categories

Derived from card text by keyword (English + Indonesian), in this
priority order. No match = unknown = untrusted by category.

| Category | Example wording |
| --- | --- |
| `send-email` | send/reply email, kirim/balas email/surel |
| `send-message` | send a message, kirim pesan, WhatsApp, Telegram, SMS |
| `post` | post, publish, posting, memposting |
| `download` | download, unduh, mengunduh, simpan file |
| `upload` | upload, unggah, mengunggah, lampirkan |
| `connector` | connector, konektor, integration, integrasi, MCP, plugin |
| `connector-read` | read/search/list/check + a service (Gmail, calendar, GitHub, Drive, …) with no write verb anywhere |
| `device` | device, perangkat, phone, ponsel |
| `open-site` | open, visit, browse, buka, membuka, situs — or any card that names a site and matches nothing else |

Categories are keyword guesses: a card can be classified by a word
that is not its main action. Trusting a category trusts every
card classified into it. When in doubt, trust the site or the
chat instead — they are narrower.

## How detection works

muse.ai exposes no approval API, so detection is heuristic: an
initialization script in the account webview (never in sign-in
popups) looks for a visible, enabled approval button pair inside
one bounded card container. Connector/action cards sit inline in
the chat transcript and may label the buttons with the action
itself (**Send / Don't send**), so a card Muse marks as an
approval card (`data-testid="hatch-inline-approval-card"`) is
recognised wherever it sits; an unmarked action-labelled pair,
or any pair inside the transcript, needs explicit approval
wording in the card text. **Allow once** is preferred over plain
Allow, and Always allow (a standing grant) is only used when
nothing narrower is offered. A container holding more than one
Deny is a combined card whose items cannot be told apart here,
so it is left for you. A lone word or button in chat history is
not a card.

The page only *reports* cards. The trust decision is made
natively (Rust on desktop, Kotlin on Android): the reported site
must actually appear in the card text, the category and the
money-card verdict are re-derived from the text, and the click
script sent back re-finds the exact card by fingerprint,
re-verifies the visible pair, the reported text, and the money
guard before clicking Allow once and confirming back. Only a
confirmed click enters the log. The only configuration pushed
into the page is the on/off flag; trust lists never enter the
page, and account pages keep zero IPC (desktop reports ride the
same intercepted-navigation signal as the agent radar; Android
uses a per-account JS bridge that native code re-validates).

## Honest limits

- The marked-card testid and action-labelled buttons follow the
  public behaviour of approval cards; if muse.ai changes that
  markup, a card that no longer matches simply is not
  auto-clicked and does not appear as a pending card — the
  radar's waiting-for-approval state still shows. Wording-based
  categories can still misclassify.
- **One watcher per account.** Do not run another auto-approve
  tool/watcher on the same account at the same time: two
  watchers can double-approve the same card.
- A trusted card can do more than its text suggests. The warning
  on first enable says so; the log is the audit trail.
- Site trust is exact-host only (`www.example.com` ≠
  `example.com`); trust each host the cards actually name.
