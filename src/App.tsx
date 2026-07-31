import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AppShell } from "./components/AppShell";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { CommandCenter } from "./screens/CommandCenter";
import { Opportunities } from "./screens/Opportunities";
import { OpportunityDetail } from "./screens/OpportunityDetail";
import { ContractLaunch } from "./screens/ContractLaunch";
import { SopTraining } from "./screens/SopTraining";
import { Workforce } from "./screens/Workforce";
import { AIBriefing } from "./screens/AIBriefing";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Do not return scrollTo's result: some browser tweaks patch scrollTo to
    // return a value, which React would then call as an effect cleanup.
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <ErrorBoundary key={pathname}>
      <AppShell>
        <ScrollToTop />
        <Routes>
        <Route path="/" element={<CommandCenter />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/opportunities/:id" element={<OpportunityDetail />} />
        <Route path="/launches/:id" element={<ContractLaunch />} />
        <Route path="/sop" element={<SopTraining />} />
        <Route path="/workforce" element={<Workforce />} />
        <Route path="/briefing" element={<AIBriefing />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </ErrorBoundary>
  );
}
