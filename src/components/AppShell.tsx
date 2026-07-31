import { useState, type ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { ToastStack } from "./ui";

const nav = [
  { to: "/", label: "Command Center", icon: "◫" },
  { to: "/opportunities", label: "Opportunities", icon: "◎" },
  { to: "/launches/launch-apartments", label: "Contract Launch", icon: "▶", match: "/launches" },
  { to: "/sop", label: "SOP & Training", icon: "≡" },
  { to: "/workforce", label: "Workforce", icon: "⚭" },
  { to: "/briefing", label: "AI Briefing", icon: "✳" },
];

const WORKSPACES = [
  "All markets — Texas",
  "DFW / North Texas",
  "Austin",
  "San Antonio",
  "Houston",
];

export function AppShell({ children }: { children: ReactNode }) {
  const [workspace, setWorkspace] = useState(WORKSPACES[0]);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-navy-50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-navy-800 bg-navy-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5">
          <button
            className="rounded-md border border-navy-700 px-2 py-1 text-sm lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
          <div className="flex min-w-0 items-baseline gap-2">
            <span className="truncate text-base font-semibold tracking-tight">
              Growth Operating Layer
            </span>
            <span className="hidden text-xs text-navy-300 sm:inline">working title</span>
          </div>
          <span className="hidden items-center rounded-full border border-caution-600/60 bg-caution-600/15 px-2.5 py-0.5 text-[11px] font-medium text-caution-100 md:inline-flex">
            Illustrative concept — not connected to live systems
          </span>
          <div className="ml-auto flex items-center gap-3">
            <label className="hidden items-center gap-1.5 text-xs text-navy-300 sm:flex">
              Workspace
              <select
                value={workspace}
                onChange={(e) => setWorkspace(e.target.value)}
                className="rounded-md border border-navy-700 bg-navy-900 px-2 py-1 text-xs text-white"
              >
                {WORKSPACES.map((w) => (
                  <option key={w}>{w}</option>
                ))}
              </select>
            </label>
            <span className="flex items-center gap-2 text-xs text-navy-200">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy-700 text-[11px] font-semibold">
                EV
              </span>
              <span className="hidden sm:inline">Executive view</span>
            </span>
          </div>
        </div>
        {/* Mobile disclaimer line */}
        <div className="border-t border-navy-800 bg-navy-900 px-4 py-1 text-center text-[11px] text-caution-100 md:hidden">
          Illustrative concept — not connected to live systems
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        {/* Sidebar */}
        <aside
          className={`${
            menuOpen ? "block" : "hidden"
          } w-full shrink-0 border-b border-navy-100 bg-white px-2 py-3 lg:block lg:min-h-[calc(100vh-49px)] lg:w-56 lg:border-b-0 lg:border-r`}
        >
          <nav className="flex flex-wrap gap-1 lg:flex-col">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => {
                  const active =
                    isActive ||
                    (item.match ? window.location.pathname.startsWith(item.match) : false);
                  return `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-navy-100 text-navy-900"
                      : "text-navy-500 hover:bg-navy-50 hover:text-navy-800"
                  }`;
                }}
              >
                <span className="w-4 text-center text-navy-400" aria-hidden>
                  {item.icon}
                </span>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-6 hidden rounded-lg border border-navy-100 bg-navy-50 p-3 text-[11px] leading-relaxed text-navy-500 lg:block">
            <p className="font-semibold text-navy-600">Prototype v0.1</p>
            <p className="mt-1">
              Seeded, deterministic data. Statuses labeled “needs confirmation” are not verified
              facts.
            </p>
          </div>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1 px-4 py-5 pb-16 lg:px-6">{children}</main>
      </div>

      {/* Persistent footer disclaimer */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 border-t border-navy-100 bg-white/95 px-4 py-1.5 text-center text-[11px] text-navy-400 backdrop-blur">
        Illustrative concept prototype · Not connected to live systems · No statuses, awards, or
        amounts are verified
      </footer>

      <ToastStack />
    </div>
  );
}
