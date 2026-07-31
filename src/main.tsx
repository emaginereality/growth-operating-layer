import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { StoreProvider } from "./state/store";
import "./index.css";

// Some browser extensions monkey-patch history.pushState/replaceState with
// broken wrappers, which crashes client-side routing. Guard both so a throwing
// wrapper cannot take the app down with it.
for (const method of ["pushState", "replaceState"] as const) {
  const original = window.history[method].bind(window.history);
  window.history[method] = (...args: Parameters<History["pushState"]>) => {
    try {
      return original(...args);
    } catch (err) {
      console.warn(`history.${method} threw (ignored so navigation can continue):`, err);
    }
  };
}

// Last-resort visibility: if an uncaught error unmounts the app entirely,
// paint the error on screen instead of leaving a blank page.
function showFatal(message: string) {
  setTimeout(() => {
    const root = document.getElementById("root");
    if (!root || root.childElementCount > 0) return;
    const panel = document.createElement("div");
    panel.style.cssText =
      "max-width:640px;margin:48px auto;padding:24px;background:#fff;border:1px solid #e4ebf3;border-radius:12px;font-family:system-ui,sans-serif;color:#101b2b";
    const h = document.createElement("h1");
    h.textContent = "The prototype hit an unexpected error";
    h.style.cssText = "font-size:16px;font-weight:600;color:#8e3325;margin:0 0 8px";
    const p = document.createElement("p");
    p.textContent = "Please share this message so it can be fixed:";
    p.style.cssText = "font-size:14px;margin:0 0 12px";
    const pre = document.createElement("pre");
    pre.textContent = message;
    pre.style.cssText =
      "background:#f3f6fa;padding:12px;border-radius:8px;font-size:12px;white-space:pre-wrap;word-break:break-word";
    const a = document.createElement("a");
    a.href = "/";
    a.textContent = "Reload Command Center";
    a.style.cssText = "font-size:14px;color:#3a577d";
    panel.append(h, p, pre, a);
    root.appendChild(panel);
  }, 0);
}
window.addEventListener("error", (e) => {
  const stack = e.error instanceof Error && e.error.stack ? `\n\n${e.error.stack}` : "";
  const where = e.filename ? `\n\nat ${e.filename}:${e.lineno}:${e.colno}` : "";
  showFatal(`${e.message || String(e.error)}${stack || where}`);
});
window.addEventListener("unhandledrejection", (e) => {
  const stack = e.reason instanceof Error && e.reason.stack ? e.reason.stack : String(e.reason);
  showFatal(stack);
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>
  </StrictMode>,
);
