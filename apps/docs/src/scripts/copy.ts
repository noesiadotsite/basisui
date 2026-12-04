// Copy buttons: on every command (Command.astro) and every block of code on the page. Each says what it copied,
// shows a tick for a moment, and announces "Copied" once.
const sign = `<svg class="site-copy-sign" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="9" y="9" width="12" height="12" rx="1"></rect><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"></path></svg><svg class="site-copied-sign" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7"></path></svg>`;

const announcer = document.createElement("p");
announcer.className = "site-hidden";
announcer.setAttribute("aria-live", "polite");
document.body.append(announcer);

// Each block of code gets a frame holding it and its button, so the button stays put while the code scrolls.
for (const pre of document.querySelectorAll<HTMLPreElement>(".site-main pre")) {
  if (pre.parentElement?.classList.contains("site-code")) continue;
  const frame = document.createElement("div");
  frame.className = "site-code";
  pre.replaceWith(frame);
  frame.append(pre);
  const button = document.createElement("button");
  button.type = "button";
  button.className = "site-copy";
  button.setAttribute("aria-label", "Copy the code");
  button.innerHTML = sign;
  frame.append(button);
}

// The clipboard API where it is allowed; where it is refused (an embedded page, a plain-http host), the older copy
// command from a selected, unseen text area. Focus goes back to the button either way.
async function write(text: string, button: HTMLButtonElement) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.className = "site-hidden";
    document.body.append(area);
    area.select();
    const done = document.execCommand("copy");
    area.remove();
    button.focus();
    return done;
  }
}

document.addEventListener("click", async (event) => {
  const button = (event.target as Element | null)?.closest<HTMLButtonElement>(".site-copy");
  if (!button) return;
  const text = button.dataset.copy ?? button.parentElement?.querySelector("pre")?.textContent ?? "";
  if (!(await write(text.replace(/\n$/, ""), button))) return;
  button.dataset.copied = "";
  announcer.textContent = "Copied";
  window.setTimeout(() => {
    delete button.dataset.copied;
    announcer.textContent = "";
  }, 1600);
});
