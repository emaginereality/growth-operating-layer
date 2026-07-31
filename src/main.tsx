import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { StoreProvider } from "./state/store";
import "./index.css";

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
window.addEventListener("error", (e) => showFatal(e.message || String(e.error)));
window.addEventListener("unhandledrejection", (e) => showFatal(String(e.reason)));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>
  </StrictMode>,
);
