import { activationMarkup, updateMarkup, overlayStyles } from "./overlay-assets.js";

function addParticles(container) {
  for (let i = 0; i < 12; i++) {
    const dot = container.ownerDocument.createElement("div");
    dot.className = "nexus-particle";
    const size = 2 + Math.random() * 3 + "px";
    Object.assign(dot.style, {
      left: Math.random() * 100 + "%",
      animationDelay: Math.random() * 8 + "s",
      animationDuration: 6 + Math.random() * 4 + "s",
      width: size,
      height: size,
    });
    container.append(dot);
  }
}

// ak0PdJK, b3mZBw and 6YSzrU. Use textContent for response messages.
function bindActivation(root, modal, activate, onReload) {
  const input = root.querySelector("#auth-key");
  const button = root.querySelector("#nexus-redeem");
  const label = button.querySelector(".btn-text");
  const arrow = button.querySelector(".arrow-icon");
  const status = root.querySelector("#nexus-status");
  status.setAttribute("role", "status");
  input.setAttribute("aria-label", "License key");
  let reloadTimer;

  function showStatus(text = "", state = "") {
    status.textContent = text;
    status.className = ("nexus-status " + state).trim();
    input.classList.remove("error", "success");
    if (state) input.classList.add(state);
  }

  function busy(value) {
    button.disabled = value;
    button.classList.toggle("disabled", value);
    label.textContent = value ? "Activating..." : "Activate";
    arrow.setAttribute("class", value ? "spinner-icon" : "arrow-icon");
  }

  async function submit(event) {
    event.preventDefault();
    if (button.disabled || reloadTimer !== undefined) return;
    const key = input.value.trim();
    if (key.length < 4) {
      showStatus("Please enter a valid license key", "error");
      return;
    }
    busy(true);
    try {
      await activate(key);
      if (!root.isConnected) return;
      showStatus("Success! Reloading...", "success");
      modal.classList.add("active");
      reloadTimer = setTimeout(onReload, 2000);
    } catch (error) {
      showStatus(String(error), "error");
    } finally {
      busy(false);
    }
  }

  button.addEventListener("click", submit);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") submit(event);
  });
  input.addEventListener("input", () => showStatus());
  return () => clearTimeout(reloadTimer);
}

/**
 * TaN3CMj. Call with a document and the result of loader.start().
 * Supply activate as loader.activate. External links become callback events.
 * Returns a cleanup function. There is no automatic navigation or submission.
 */
export function showOverlay(doc, result, {
  activate, onLink = () => {}, onReload = () => {}, notify = () => {},
} = {}) {
  const update = result.action === "update";
  if (!update && result.action !== "activate") throw new Error("Expected an overlay action");
  if (!update && typeof activate !== "function") throw new TypeError("Missing activation handler");
  if (doc.getElementById("nexus-overlay")) throw new Error("Overlay already open");

  const template = doc.createElement("template");
  template.innerHTML = update ? updateMarkup : activationMarkup;
  const root = template.content.querySelector("#nexus-overlay");
  const modal = template.content.querySelector("#nexus-loading-modal");
  const style = doc.createElement("style");
  style.textContent = overlayStyles;
  doc.head.append(style);
  doc.body.append(template.content);
  addParticles(root.querySelector(".nexus-particles"));

  const previous = [doc.documentElement, doc.body].map(element => {
    const css = element.style.cssText;
    const locked = {
      overflow: "hidden", height: "100%", width: "100%",
      position: "relative", transform: "none", zoom: "1",
    };
    for (const [property, value] of Object.entries(locked)) {
      element.style.setProperty(property, value, "important");
    }
    return () => { element.style.cssText = css; };
  });

  const unbind = update ? null : bindActivation(root, modal,
    key => activate(key, result.platform), onReload);
  let closed = false;
  function close() {
    if (closed) return;
    closed = true;
    observer.disconnect();
    unbind?.();
    root.remove();
    modal?.remove();
    style.remove();
    previous.forEach(restore => restore());
  }

  const observer = new doc.defaultView.MutationObserver(() => {
    if (!root.isConnected) close();
  });
  observer.observe(doc.body, { childList: true, subtree: true });
  for (const event of ["click", "mousedown", "mouseup", "pointerdown", "pointerup",
    "touchstart", "touchend", "keydown", "keyup", "keypress", "focusin", "focusout"]) {
    root.addEventListener(event, e => e.stopPropagation());
  }
  root.querySelector("#nexus-close-btn").addEventListener("click", close);
  root.querySelector("#nexus-header-close").addEventListener("click", close);
  for (const anchor of root.querySelectorAll("a[data-link]")) {
    anchor.href = "#";
    anchor.addEventListener("click", event => {
      event.preventDefault();
      onLink(anchor.dataset.link);
    });
  }
  for (const link of root.querySelectorAll('a[href="#"]:not([data-link])')) {
    link.addEventListener("click", event => {
      event.preventDefault();
      notify(link.id === "nexus-how-to-disable"
        ? "Open Tampermonkey, find Nexus, and switch it off."
        : "Look for your Nexus license key on the order confirmation page or in your confirmation email.");
    });
  }
  return close;
}
