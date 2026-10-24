(() => {
  let state = { running: false, sent: 0, total: 0, timer: null };

  const INPUT_SELECTORS = [
    'footer div[contenteditable="true"][role="textbox"]',      // WhatsApp
    'div[contenteditable="true"][data-tab="10"]',               // WhatsApp (alt)
    'div[role="textbox"][contenteditable="true"]',              // Discord, Instagram, Messenger, Slack
    'div[contenteditable="true"][data-lexical-editor="true"]',
    'div.input-message-input[contenteditable="true"]',          // Telegram Web
    'textarea'
  ];
  const SEND_SELECTORS = [
    'button[aria-label="Send"]',
    '[role="button"][aria-label="Send"]',
    '[aria-label="Send message"]',
    '[aria-label="Press enter to send"]',
    'button[data-testid="send"]', '[data-testid="send"]',
    'span[data-icon="send"]',
    'button[data-qa="texty_send_button"]',
    'button.btn-send'
  ];

  function findInput() {
    const a = document.activeElement;
    if (a && (a.isContentEditable || a.tagName === "TEXTAREA")) return a;
    for (const s of INPUT_SELECTORS) {
      const els = [...document.querySelectorAll(s)].filter(e => e.offsetParent !== null);
      if (els.length) return els[els.length - 1];
    }
    return null;
  }

  function setText(el, text) {
    el.focus();
    if (el.tagName === "TEXTAREA") {
      const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set;
      setter.call(el, text);
      el.dispatchEvent(new Event("input", { bubbles: true }));
    } else {
      document.execCommand("selectAll", false, null);
      document.execCommand("delete", false, null);
      document.execCommand("insertText", false, text);
    }
  }

  function submit(el) {
    for (const s of SEND_SELECTORS) {
      const b = document.querySelector(s);
      if (b) { (b.closest("button,[role='button']") || b).click(); return; }
    }
    // Fallback: simulate Enter
    const opts = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
    el.dispatchEvent(new KeyboardEvent("keydown", opts));
    el.dispatchEvent(new KeyboardEvent("keypress", opts));
    el.dispatchEvent(new KeyboardEvent("keyup", opts));
  }

  function stop() { state.running = false; clearTimeout(state.timer); clearTimeout(state.pending); state.timer = null; state.pending = null; }

  function tick(message, delayMs) {
    if (!state.running) return;
    if (state.sent >= state.total) return stop();
    const el = findInput();
    if (!el) return stop();
    setText(el, message);
    state.pending = setTimeout(() => {
      if (!state.running) return;
      submit(el);
      state.sent++;
      state.timer = setTimeout(() => tick(message, delayMs), delayMs);
    }, 150);
  }

  chrome.runtime.onMessage.addListener((msg, _s, reply) => {
    if (msg.type === "start") {
      stop();
      if (!findInput()) return reply({ error: "Couldn't find the message box. Open a chat and click into it." });
      state = { running: true, sent: 0, total: Math.min(1000, Math.max(1, Number(msg.count) || 1)), timer: null, pending: null };
      tick(msg.message, Math.max(1000, msg.delay * 1000));
      reply({ ok: true });
    } else if (msg.type === "stop") {
      stop(); reply({ ok: true });
    } else if (msg.type === "status") {
      reply({ running: state.running, sent: state.sent, total: state.total });
    }
  });
})();
