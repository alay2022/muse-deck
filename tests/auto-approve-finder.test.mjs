// Behavioural test for the auto-approve page finder core:
// connector cards inline in the transcript, action-labelled
// buttons, Allow-once preference, combined-card guard.
// Run: node tests/auto-approve-finder.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const rust = readFileSync(join(root, "src-tauri/src/autoapprove.rs"), "utf8");
const core = rust.split('const PAGE_CORE: &str = r#"')[1].split('"#;')[0];

// Minimal DOM: elements with parent/children, text, attributes.
class El {
  constructor(tag, text = "", attrs = {}) {
    this.tagName = tag.toUpperCase();
    this.ownText = text;
    this.attrs = attrs;
    this.children = [];
    this.parentElement = null;
    this.disabled = false;
  }
  add(child) {
    child.parentElement = this;
    this.children.push(child);
    return child;
  }
  get innerText() {
    return [this.ownText, ...this.children.map((c) => c.innerText)]
      .filter(Boolean)
      .join(" ");
  }
  get textContent() {
    return this.innerText;
  }
  getAttribute(name) {
    return this.attrs[name] ?? null;
  }
  getClientRects() {
    return [{}];
  }
  getBoundingClientRect() {
    return { width: 80, height: 32 };
  }
  matches(selector) {
    if (selector === '[data-testid="hatch-inline-approval-card"]') {
      return this.attrs["data-testid"] === "hatch-inline-approval-card";
    }
    return false;
  }
  closest(selector) {
    let node = this;
    while (node) {
      if (selector === '[role="log"]' && node.attrs.role === "log") return node;
      if (
        selector === '[data-testid="hatch-inline-approval-card"]' &&
        node.matches(selector)
      ) {
        return node;
      }
      node = node.parentElement;
    }
    return null;
  }
  querySelectorAll(selector) {
    const out = [];
    const walk = (node) => {
      for (const child of node.children) {
        if (selector.includes("button") && child.tagName === "BUTTON") {
          out.push(child);
        }
        walk(child);
      }
    };
    walk(this);
    return out;
  }
}

function runFinder(body) {
  const document = {
    body,
    documentElement: body,
    querySelectorAll: (sel) => body.querySelectorAll(sel),
  };
  const sandbox = {
    document,
    location: { pathname: "/chat/abc" },
    getComputedStyle: () => ({
      display: "block",
      visibility: "visible",
      opacity: "1",
    }),
  };
  vm.createContext(sandbox);
  vm.runInContext(`${core}\nthis.__find = findCards;`, sandbox);
  return sandbox.__find();
}

const btn = (text) => new El("button", text);
const card = (text, buttons, attrs = {}) => {
  const el = new El("div", text, attrs);
  for (const b of buttons) el.add(b);
  return el;
};
const marked = { "data-testid": "hatch-inline-approval-card" };
let passed = 0;
const ok = (label) => console.log(`PASS ${++passed} ${label}`);

// 1. Marked connector card inline in the transcript, action
// labels (the reported failure: connector approvals ignored).
{
  const body = new El("body");
  const log = body.add(new El("div", "", { role: "log" }));
  const send = btn("Send");
  log.add(
    card("Send email via Gmail to the team?", [send, btn("Don't send")], marked),
  );
  const found = runFinder(body);
  assert.equal(found.length, 1);
  assert.equal(found[0].allowBtn, send);
  ok("marked connector card in transcript, Send/Don't send");
}

// 2. Unmarked action pair needs explicit approval wording.
{
  const body = new El("body");
  body.add(card("Send email via Gmail?", [btn("Send"), btn("Don't send")]));
  assert.equal(runFinder(body).length, 0);
  const body2 = new El("body");
  body2.add(
    card("Muse needs approval to send email via Gmail", [
      btn("Send"),
      btn("Don't send"),
    ]),
  );
  assert.equal(runFinder(body2).length, 1);
  ok("unmarked action pair gated on approval wording");
}

// 3. Allow once beats Always allow in the same card.
{
  const body = new El("body");
  const once = btn("Allow once");
  body.add(
    card(
      "Allow Muse to open example.com?",
      [btn("Always allow"), once, btn("Deny")],
      marked,
    ),
  );
  const found = runFinder(body);
  assert.equal(found.length, 1);
  assert.equal(found[0].allowBtn, once);
  ok("allow once preferred over always allow");
}

// 4. Combined card (two Deny in one container) is left alone.
{
  const body = new El("body");
  body.add(
    card(
      "Ren needs approval to continue: send email, post update",
      [btn("Allow"), btn("Deny"), btn("Allow"), btn("Deny")],
      marked,
    ),
  );
  assert.equal(runFinder(body).length, 0);
  ok("combined multi-item card not clicked");
}

// 5. Composer Send next to Cancel is not an approval card.
{
  const body = new El("body");
  body.add(card("Message Muse", [btn("Send"), btn("Cancel")]));
  assert.equal(runFinder(body).length, 0);
  ok("composer send/cancel ignored");
}

// 6. Plain Allow/Deny in transcript without marker or strong
// wording stays ignored (chat-history lookalike).
{
  const body = new El("body");
  const log = body.add(new El("div", "", { role: "log" }));
  log.add(card("Allow this? Allow Deny", [btn("Allow"), btn("Deny")]));
  assert.equal(runFinder(body).length, 0);
  ok("unmarked transcript lookalike ignored");
}

// 7. Nested combined card: per-item rows inside one marked
// root still count as combined (2 Deny in root) -> skipped.
{
  const body = new El("body");
  const root = card("Ren needs approval to continue", [], marked);
  root.add(card("Send email via Gmail", [btn("Send"), btn("Don't send")]));
  root.add(card("Post to Threads", [btn("Post"), btn("Cancel")]));
  body.add(root);
  assert.equal(runFinder(body).length, 0);
  ok("nested combined marked card skipped");
}

// 8. Allow once in footer + Always allow on marked root:
// one entry, Allow once wins.
{
  const body = new El("body");
  const once = btn("Allow once");
  const root = card("Allow Muse to open example.com?", [btn("Always allow")], marked);
  root.add(card("", [once, btn("Deny")]));
  body.add(root);
  const found = runFinder(body);
  assert.equal(found.length, 1);
  assert.equal(found[0].allowBtn, once);
  ok("nested allow-once beats always-allow");
}

// 9. Transcript widget with generic labels is not a card.
{
  const body = new El("body");
  const log = body.add(new El("div", "", { role: "log" }));
  log.add(
    card("Muse wants to check your Gmail inbox", [
      btn("Continue"),
      btn("Cancel"),
    ]),
  );
  assert.equal(runFinder(body).length, 0);
  ok("transcript continue/cancel widget ignored");
}

// 10. Read-action labels on a marked connector card are found
// (Search / Don't search), so the read-only smart tier can work.
{
  const body = new El("body");
  const log = body.add(new El("div", "", { role: "log" }));
  const search = btn("Search");
  log.add(
    card("Search Gmail for the invoice?", [search, btn("Don't search")], marked),
  );
  const found = runFinder(body);
  assert.equal(found.length, 1);
  assert.equal(found[0].allowBtn, search);
  ok("marked read-action connector card, Search/Don't search");
}

// 11. Combined shape with ONE Deny but per-item Allow buttons:
// never guess which item the first Allow approves.
{
  const body = new El("body");
  body.add(
    card(
      "Ren needs approval: send email and post update",
      [btn("Allow once"), btn("Allow once"), btn("Deny")],
      marked,
    ),
  );
  assert.equal(runFinder(body).length, 0);
  ok("combined one-deny many-allow card skipped");
}

console.log(`\nALL ${passed} CHECKS PASSED`);
