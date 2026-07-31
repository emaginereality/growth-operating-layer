import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import {
  launches as seedLaunches,
  priorities as seedPriorities,
  recommendations as seedRecs,
  seedEvents,
  workforceGaps as seedGaps,
  sops as seedSops,
  type EventEntry,
  type ItemStatus,
  type Launch,
  type Owner,
  type Priority,
  type Recommendation,
  type Sop,
  type StatusLabel,
  type WorkforceGap,
} from "../data/seed";

export interface Toast {
  id: number;
  text: string;
}

interface State {
  priorities: Priority[];
  launches: Launch[];
  recommendations: Recommendation[];
  events: EventEntry[];
  gaps: WorkforceGap[];
  sops: Sop[];
  toasts: Toast[];
  nextId: number;
}

type Action =
  | { type: "priority/status"; id: string; status: StatusLabel; done?: boolean }
  | { type: "priority/owner"; id: string; owner: Owner }
  | { type: "launch/itemStatus"; launchId: string; itemId: string; status: ItemStatus }
  | { type: "launch/itemOwner"; launchId: string; itemId: string; owner: Owner }
  | {
      type: "launch/blocker";
      launchId: string;
      itemId: string;
      what: string;
      who: Owner;
      decision: string;
    }
  | { type: "launch/clearBlocker"; launchId: string; itemId: string }
  | { type: "rec/accept"; id: string }
  | { type: "rec/dismiss"; id: string }
  | { type: "rec/reopen"; id: string }
  | { type: "rec/editDraft"; id: string; draft: string }
  | { type: "gap/assign"; id: string; owner: Owner }
  | { type: "gap/escalate"; id: string }
  | { type: "sop/assign"; id: string }
  | { type: "toast"; text: string }
  | { type: "toast/clear"; id: number }
  | { type: "event"; text: string; sourceLabel: string; sourceRoute: string };

const initial: State = {
  priorities: seedPriorities,
  launches: seedLaunches,
  recommendations: seedRecs,
  events: seedEvents,
  gaps: seedGaps,
  sops: seedSops,
  toasts: [],
  nextId: 1,
};

function withEvent(
  state: State,
  text: string,
  sourceLabel: string,
  sourceRoute: string,
): State {
  const entry: EventEntry = {
    id: `ev-new-${state.nextId}`,
    when: "Just now",
    text,
    sourceLabel,
    sourceRoute,
  };
  return { ...state, events: [entry, ...state.events], nextId: state.nextId + 1 };
}

function withToast(state: State, text: string): State {
  return {
    ...state,
    toasts: [...state.toasts, { id: state.nextId, text }],
    nextId: state.nextId + 1,
  };
}

function updateItem(
  state: State,
  launchId: string,
  itemId: string,
  patch: Partial<Launch["items"][number]>,
): State {
  return {
    ...state,
    launches: state.launches.map((l) =>
      l.id === launchId
        ? { ...l, items: l.items.map((i) => (i.id === itemId ? { ...i, ...patch } : i)) }
        : l,
    ),
  };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "priority/status": {
      const p = state.priorities.find((x) => x.id === action.id);
      let next: State = {
        ...state,
        priorities: state.priorities.map((x) =>
          x.id === action.id
            ? { ...x, status: action.status, done: action.done ?? x.done }
            : x,
        ),
      };
      if (p) {
        next = withEvent(
          next,
          `Priority "${p.title}" marked ${action.status.toLowerCase()}.`,
          p.sourceLabel,
          p.sourceRoute,
        );
        next = withToast(next, `Marked "${p.title}" as ${action.status.toLowerCase()}.`);
      }
      return next;
    }
    case "priority/owner": {
      const p = state.priorities.find((x) => x.id === action.id);
      let next: State = {
        ...state,
        priorities: state.priorities.map((x) =>
          x.id === action.id ? { ...x, owner: action.owner } : x,
        ),
      };
      if (p) {
        next = withEvent(
          next,
          `Priority "${p.title}" assigned to ${action.owner}.`,
          p.sourceLabel,
          p.sourceRoute,
        );
        next = withToast(next, `Assigned to ${action.owner}.`);
      }
      return next;
    }
    case "launch/itemStatus": {
      const launch = state.launches.find((l) => l.id === action.launchId);
      const item = launch?.items.find((i) => i.id === action.itemId);
      let next = updateItem(state, action.launchId, action.itemId, {
        status: action.status,
        ...(action.status === "Complete" ? { blocked: false } : {}),
      });
      if (launch && item) {
        next = withEvent(
          next,
          `Launch item "${item.title}" set to ${action.status.toLowerCase()}.`,
          launch.name,
          `/launches/${launch.id}`,
        );
      }
      return next;
    }
    case "launch/itemOwner": {
      let next = updateItem(state, action.launchId, action.itemId, { owner: action.owner });
      next = withToast(next, `Owner set to ${action.owner}.`);
      return next;
    }
    case "launch/blocker": {
      const launch = state.launches.find((l) => l.id === action.launchId);
      const item = launch?.items.find((i) => i.id === action.itemId);
      let next = updateItem(state, action.launchId, action.itemId, {
        blocked: true,
        owner: action.who,
        blockerNote: `${action.what} Decision needed: ${action.decision}`,
      });
      if (launch && item) {
        next = withEvent(
          next,
          `Blocker flagged on "${item.title}" — owner ${action.who}.`,
          launch.name,
          `/launches/${launch.id}`,
        );
        next = withToast(next, "Blocker flagged and routed to the owner.");
      }
      return next;
    }
    case "launch/clearBlocker": {
      const launch = state.launches.find((l) => l.id === action.launchId);
      const item = launch?.items.find((i) => i.id === action.itemId);
      let next = updateItem(state, action.launchId, action.itemId, {
        blocked: false,
        blockerNote: undefined,
      });
      if (launch && item) {
        next = withEvent(
          next,
          `Blocker cleared on "${item.title}".`,
          launch.name,
          `/launches/${launch.id}`,
        );
      }
      return next;
    }
    case "rec/accept": {
      const rec = state.recommendations.find((r) => r.id === action.id);
      let next: State = {
        ...state,
        recommendations: state.recommendations.map((r) =>
          r.id === action.id ? { ...r, state: "accepted" as const } : r,
        ),
      };
      if (rec) {
        next = withEvent(
          next,
          `AI recommendation accepted and converted to a task (illustrative).`,
          "AI briefing",
          "/briefing",
        );
        next = withToast(next, "Accepted — task created (illustrative).");
      }
      return next;
    }
    case "rec/dismiss": {
      let next: State = {
        ...state,
        recommendations: state.recommendations.map((r) =>
          r.id === action.id ? { ...r, state: "dismissed" as const } : r,
        ),
      };
      next = withToast(next, "Dismissed. The AI will not raise this again today.");
      return next;
    }
    case "rec/reopen":
      return {
        ...state,
        recommendations: state.recommendations.map((r) =>
          r.id === action.id ? { ...r, state: "open" as const } : r,
        ),
      };
    case "rec/editDraft":
      return {
        ...state,
        recommendations: state.recommendations.map((r) =>
          r.id === action.id ? { ...r, editedDraft: action.draft } : r,
        ),
      };
    case "gap/assign": {
      const gap = state.gaps.find((g) => g.id === action.id);
      let next: State = {
        ...state,
        gaps: state.gaps.map((g) =>
          g.id === action.id
            ? { ...g, owner: action.owner, readiness: "In progress" as StatusLabel, candidateStatus: g.candidateStatus === "No candidate identified" ? "Owner assigned — sourcing candidates" : g.candidateStatus }
            : g,
        ),
      };
      if (gap) {
        next = withEvent(
          next,
          `${action.owner} assigned to ${gap.hub} — ${gap.role}.`,
          "Workforce",
          "/workforce",
        );
        next = withToast(next, `${action.owner} assigned.`);
      }
      return next;
    }
    case "gap/escalate": {
      const gap = state.gaps.find((g) => g.id === action.id);
      let next: State = {
        ...state,
        gaps: state.gaps.map((g) => (g.id === action.id ? { ...g, escalated: true } : g)),
      };
      if (gap) {
        next = withEvent(
          next,
          `Staffing gap escalated to leadership: ${gap.hub} — ${gap.role}.`,
          "Workforce",
          "/workforce",
        );
        next = withToast(next, "Escalated to leadership.");
      }
      return next;
    }
    case "sop/assign": {
      const sop = state.sops.find((s) => s.id === action.id);
      let next: State = {
        ...state,
        sops: state.sops.map((s) =>
          s.id === action.id ? { ...s, assigned: s.assigned + 1 } : s,
        ),
      };
      if (sop) {
        next = withEvent(
          next,
          `Training assigned from SOP "${sop.title}".`,
          "SOP & Training",
          "/sop",
        );
        next = withToast(next, "Training assigned (illustrative).");
      }
      return next;
    }
    case "toast":
      return withToast(state, action.text);
    case "toast/clear":
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.id) };
    case "event":
      return withEvent(state, action.text, action.sourceLabel, action.sourceRoute);
    default:
      return state;
  }
}

const StoreContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
