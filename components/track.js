// Where answers go. Set NEXT_PUBLIC_SUBMIT_URL to a Google Apps Script web-app URL (see SETUP.md).
const URL_ = process.env.NEXT_PUBLIC_SUBMIT_URL;
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

async function send(type, payload) {
  if (URL_) {
    // text/plain avoids a CORS preflight, which Apps Script doesn't support
    await fetch(URL_, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ type, ...payload }) });
  } else {
    // local dev server (npm run dev) has real API routes
    await fetch(`${base}/api/${type}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  }
}

export async function submitAnswer(a) {
  try {
    const saved = JSON.parse(localStorage.getItem("stube_answers") || "[]");
    saved.push({ ...a, at: new Date().toISOString() });
    localStorage.setItem("stube_answers", JSON.stringify(saved)); // backup on this device
  } catch {}
  try { await send("submit", a); } catch {}
}
export async function trackVisit() { try { await send("visit", {}); } catch {} }
