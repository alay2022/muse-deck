# Auto-approve ALL (per account, on by default, DWYOR)

Auto-approve clicks **Allow** on muse.ai approval cards for you.
By the owner's decision it is **on by default for every account
and approves ALL recognised cards** — no trust list, no smart
tier, no cards left waiting. DWYOR: do your own research, the
risk is yours. If you do not want that on an account, turn it
off in that account's sheet; the opt-out is one prominent button
and stays off across restarts.

Concept inspired by homieyangg/muse-auto-approve (MIT); the
implementation and UI here are original.

## Rules

- **On by default, approve ALL.** A fresh account, an account
  created before this feature, and an account whose stored
  setting predates approve-ALL all auto-approve — including
  accounts a pre-ALL build stored as off (that era's default,
  never an opt-out): they migrate ON once, marked so it never
  repeats. An account you turn off after that migration stays
  off. Turning it on manually (after
  an opt-out or a backup import) requires accepting the DWYOR
  warning the first time; the backend refuses the first manual
  enable without that acknowledgement, and turning on always
  selects ALL — there is no narrower mode in the UI.
- **Everything recognised clicks.** Send, post, upload,
  connector writes, delete and other destructive actions,
  payment / checkout / order / price cards, unknown actions,
  and **Always allow** when nothing narrower is offered. There
  are no money or destructive exceptions in ALL mode. When a
  card offers several approvals, the narrowest wins: Allow once
  beats plain Allow, which beats an action label (Send, Pay,
  Delete, …), which beats Always allow, which beats a
  navigation-ish label (View, Read, Open, Check) — a
  "View details" button next to Always allow never steals the
  click, and a pure Details/More button is never clicked.
  Send/Post keep their action rank.
- **Combined marked cards** (several items under one approval
  card Muse marked, each with its own Allow/Deny, up to 32
  buttons) approve one item at a time, lowest rank first; when
  approving an item changes the card text or button count, the
  next item is reported and approved in turn. Every number in
  the text (item counts, order numbers short or long) is part
  of the card fingerprint — only clock times are masked — so
  a repeat card with a new number is not stalled by the last
  click, and an identical card that disappears and returns
  (or returns after sleep / an off-on toggle) is reported
  again. "Allow always", "Approve always", "Izinkan selalu",
  and "Allow for all chats" count as Always allow, never as
  the narrower plain Allow.
- **Opt-out.** Account sheet → **Turn off auto-approve**. That
  stops scanning and clicking for that account immediately and
  persists. Turning it back on is approve ALL again.
- **Backup import forces off.** A backup never arrives switched
  on, whatever it claims — auto-approve is per-machine consent,
  and the one-time migration never switches an import on.
  After import, each account stays off until you turn it on and
  accept the warning. The click log imports sanitized.
- **Gates still apply.** No click while the account is sleeping,
  the app is locked (desktop), or the route is fail-closed
  blocked. Account identity comes from the webview itself, never
  from page data, so one account's page cannot approve for
  another.
- **One click per card.** A card that was auto-clicked is not
  clicked again while it stays on screen. Once it disappears,
  its clicked state is forgotten, so an identical repeat card
  later is decided (and clicked) afresh. A card that changed
  or vanished before the click landed is a miss, never a
  guess.
- **Log.** Every confirmed auto-click is logged locally (time,
  account, site/action/chat, card summary, matched as
  "approve ALL"), capped at 200 entries. View and clear it in
  the account sheet (desktop) or the account's auto-approve
  dialog (Android). Deleting an account deletes its log entries.
- **Decision inbox.** With ALL on, recognised cards never wait
  there. Cards only appear when auto-approve is off for that
  account, a gate is closed, or the card was not recognised.

## Legacy trusted-only path

A stored config with `approveAll: false` (only reachable by
hand-editing state; nothing in the UI sets it) keeps the old
behaviour: a card clicks only when its site, action category, or
chat is trusted, or under the old smart tier (open-site,
download, read-only connector); money and destructive cards and
Always allow always wait. The trust commands still exist for
that path. Any manual turn-on switches the account back to ALL.

Action categories (legacy path, and the log/inbox label) are
derived from card text by keyword (English + Indonesian):
`send-email`, `send-message`, `post`, `download`, `upload`,
`connector`, `connector-read`, `device`, `open-site`. No match =
unknown — clicked anyway in ALL mode.

## How detection works

muse.ai exposes no approval API, so detection is heuristic: an
initialization script in the account webview (never in sign-in
popups) looks for a visible, enabled approval button pair inside
one bounded card container. Connector/action cards sit inline in
the chat transcript and may label the buttons with the action
itself (**Send / Don't send**, **Pay / Cancel**, **Delete /
Cancel**, **Hapus / Batal**, …), so a card Muse marks as an
approval card (`data-testid="hatch-inline-approval-card"`) is
recognised wherever it sits, including combined multi-item
cards. An unmarked action-labelled pair, or any pair inside the
transcript, still needs explicit approval wording in the card
prose outside the button labels (the Allow button's own label
is not context), and an unmarked container must hold exactly
one Deny — a fake card quoted in chat history, or a widget
whose only "allow" is its button, is not clicked. A lone word or
button in chat history is not a card.

The page only *reports* cards. The decision is made natively
(Rust on desktop, Kotlin on Android): the click script sent back
re-finds the exact card by fingerprint, re-verifies the visible
pair, that the reported text really is part of the card, and
that auto-approve is still on, then clicks Allow once and
confirms back. Only a confirmed click enters the log. The only
configuration pushed into the page is the on/off flag; account
pages keep zero IPC (desktop reports ride the same
intercepted-navigation signal as the agent radar; Android uses a
per-account JS bridge that native code re-validates).

## Honest limits

- **Detection can misread.** The marked-card testid and
  action-labelled buttons follow the public behaviour of
  approval cards; if muse.ai changes that markup, a card that
  no longer matches simply is not auto-clicked (the radar's
  waiting-for-approval state still shows). Conversely, a card
  can do more than its text suggests — in ALL mode that
  includes spending money and deleting things. The log is the
  audit trail; it cannot undo a click.
- **One watcher per account.** Do not run another auto-approve
  tool/watcher on the same account at the same time: two
  watchers can double-approve the same card.
- Turning auto-approve off does not undo approvals already
  clicked, and Always allow grants already given stay given
  until revoked on muse.ai itself.
