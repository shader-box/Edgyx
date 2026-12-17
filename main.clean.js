/**
 * Nexus 1.2.0 — static reconstruction of "main scrtip.js".
 * Start with createLoader().start(). Importing this module has no side effects.
 * The host supplies profile, storage and service functions. The last step
 * describes a module request. The downloaded modules were not in the input.
 */
export { showOverlay } from "./overlay.js";

export const VERSION = "1.2.0";
export const CACHE_KEY = "nexusAuthCache";
export const CACHE_TTL = 30 * 60 * 1000;

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const messageOf = error => error instanceof Error ? error.message : String(error);

// _UzbbnG and the page predicates dispatched by MUYzEnj.
export function classifyPage({ href, isTop = true, frameSources = [] }) {
  const url = new URL(href);
  const isNova = href.includes("nova-player") ||
    frameSources.some(src => src.includes("items.learnosity.com"));
  const isSlide = href.includes("content-delivery/slide");
  if (!isTop && !isNova) return { action: "skip" };
  if (url.pathname.toLowerCase() === "/assessments-delivery/ed/assessment/error/contenterror" &&
      url.searchParams.get("errorType")?.toLowerCase() === "resourcelocked") {
    return { action: "back" };
  }
  if (isNova && href.includes("assets")) return { action: "skip" };

  // The userscript manager normally applies @match before the script starts.
  const domain = url.hostname;
  const platform = ["edgenuity", "edmentum"].find(name =>
    domain === name + ".com" || domain.endsWith("." + name + ".com")
  );
  if (!platform) return { action: "skip" };
  return { action: "start", platform, isNova, isSlide };
}

// The original patched Storage.prototype.setItem on Edgenuity. Represent
// the decision as a pure predicate so inspection cannot change site storage.
export function wouldSuppressWrite(platform, key) {
  return platform === "edgenuity" && ["RecentPageID", "WrongPageID"].includes(key);
}

// OYfpkgZ waits after each failure, including the last one.
export async function retry(operation, wait = delay, attempts = 5) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      await wait(100 * 2 ** attempt);
    }
  }
  throw new Error("Max retries reached: " + messageOf(lastError));
}

// r4iHg5 inside MUYzEnj. The stored value is serialized JSON.
export function readCache(raw, platform, userId, now, ttl = CACHE_TTL) {
  try {
    const entry = JSON.parse(raw);
    if (!entry?.data || typeof entry.timestamp !== "number" ||
        typeof entry.userId !== "string" || platform !== entry.platform ||
        now - entry.timestamp > ttl || !userId || userId === "unknown" || userId !== entry.userId) {
      return null;
    }
    return entry.data;
  } catch {
    return null;
  }
}

function idOf(profile) {
  return String(profile?.id || profile?.studentId || profile?.userId || "unknown");
}

// sp22Ye. These are the fields assembled before encryption.
export function redemptionFields(key, profile, platform) {
  return {
    key,
    userId: idOf(profile),
    name: profile.firstName ? profile.firstName + " " + profile.lastName : "",
    username: profile.userName || "",
    email: profile.email || "",
    platform,
  };
}

export function redemptionError({ status, statusText, responseText }, online = true) {
  let reason;
  if (!online) reason = "No internet connection. Please check your network and try again.";
  else if (!status) reason = "Unable to reach the server. It may be down or blocked — try again later.";
  else if (status === 200) reason = "Reached max user limit, or you already have an active key.";
  else if (status === 403) reason = "Access denied (403). Your request was blocked by the server.";
  else if (status === 400) reason = "Key not found, is expired, or is revoked. Please check your key and try again.";
  else if (status === 429) reason = "Too many requests (429). Please wait a moment and try again.";
  else if (status >= 500) reason = "Server error (" + status + "). Please try again later.";
  else reason = "Request failed (" + status + "). Please try again.";
  const detail = statusText || responseText;
  return detail ? reason + " — " + detail : reason;
}

// _KsUWvy, dyStn3c and Bhbz2p_. The original fetched JS, imported a
// temporary blob URL and passed userscript privileges to nexusOnTop.
export function moduleRequest({ platform, isNova }) {
  const file = isNova ? "novamodule" : platform === "edgenuity" ? "module" : "module-edmentum";
  return { action: "module", path: "/static/" + file + ".js", entry: "nexusOnTop" };
}

/**
 * Host contract for a single page:
 *   version() -> { version }, identify(platform) -> ID, profile(platform) -> object
 *   login(fields) and redeem(fields) -> decoded response objects
 *   storage is an optional Map-like store. onCopyId registers a menu action.
 *   wait(ms) and now() are injectable for deterministic tests.
 */
export function createLoader({
  version, identify, profile, login, redeem, storage = new Map(),
  wait = delay, now = Date.now, onCopyId = () => {},
  script = { version: VERSION }, maxVersionChecks = Infinity,
}) {

  function read(key) {
    try { return storage.get(key); } catch { return undefined; }
  }

  function save(value) {
    try { storage.set(CACHE_KEY, value); } catch { /* Optional cache. */ }
  }

  async function activate(key, platform) {
    const user = await retry(() => profile(platform), wait);
    if (idOf(user) === "unknown") throw new Error("Failed to fetch user data, try again!");
    const result = await redeem(redemptionFields(key, user, platform));
    if (result.error) throw new Error(result.message || "Invalid key, try again!");
    save("");
    return { action: "activated" };
  }

  // HwXbRC: special players authenticate without the normal account lookup.
  async function signIn({ platform, isNova, isSlide }, userId = "unknown") {
    onCopyId(userId);
    const result = await login({
      userId, isNova, isSlide, platform, noModule: true,
      beta: String(read("nexusBetaChannel")) === "true",
    });
    if (result.error) throw new Error(result.message || "Authentication failed.");
    return result;
  }

  // Bind ordinary cache entries to the current account on both platforms.
  async function authenticate(page) {
    if (page.isNova || page.isSlide) return signIn(page);
    const { platform } = page;
    const userId = platform === "edgenuity"
      ? String(await retry(() => identify(platform), wait) || "unknown")
      : idOf(await retry(() => profile(platform), wait));
    if (!userId.trim() || userId === "unknown") throw new Error("Missing account ID");
    const cached = readCache(read(CACHE_KEY), platform, userId, now());
    if (cached) {
      onCopyId(userId);
      return cached;
    }
    const data = await signIn(page, userId);
    save(JSON.stringify({ data, userId, platform, timestamp: now() }));
    return data;
  }

  // Vshl1l and VV70gql. An optional limit makes the original unbounded
  // version-check retry loop easy to exercise with a failing test service.
  async function needsUpdate() {
    if (typeof version !== "function") throw new TypeError("Missing version provider");
    for (let attempt = 1; ; attempt++) {
      try {
        const remote = await version();
        return remote.version !== (script.version ?? VERSION);
      } catch (error) {
        if (attempt >= maxVersionChecks) throw error;
        await wait(1000);
      }
    }
  }

  async function start(context) {
    const page = classifyPage(context);
    if (page.action !== "start") return page;
    if (await needsUpdate()) {
      return { action: script.isNative ? "contact-support" : "update" };
    }
    try {
      const result = await authenticate(page);
      if (result.error) throw new Error("Failed to load module content");
    } catch (error) {
      if (script.isNative) return activate(script.key, page.platform);
      return { action: "activate", platform: page.platform, reason: messageOf(error) };
    }
    return moduleRequest(page);
  }

  return { start, activate };
}
