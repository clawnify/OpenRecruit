import { useEffect } from "react";
import { AppNav, reportLocation, type AppNavItem } from "@clawnify/app/client";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Dashboard from "./routes/dashboard";
import Jobs from "./routes/jobs";
import Job from "./routes/job";
import Candidates from "./routes/candidates";
import Candidate from "./routes/candidate";
import Reports from "./routes/reports";
import ActivityFeed from "./routes/activity";
import Settings from "./routes/settings";

// One definition of the navigation. <AppNav> paints it as this app's own
// sidebar when opened directly, and hands it to the Clawnify dashboard's
// sidebar when embedded there. The dashboard is the app's home: the brand
// row opens it standalone, the app's own header does inside Clawnify.
const NAV: AppNavItem[] = [
  { id: "/dashboard", label: "Dashboard", href: "/dashboard", icon: "home", home: true },
  { id: "/jobs", label: "Jobs", href: "/jobs", icon: "briefcase" },
  { id: "/candidates", label: "Candidates", href: "/candidates", icon: "users" },
  { id: "/reports", label: "Reports", href: "/reports", icon: "bar-chart-3" },
  { id: "/activity", label: "Activity", href: "/activity", icon: "activity" },
  { id: "/settings", label: "Settings", href: "/settings", icon: "settings" },
];

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => { reportLocation(location.pathname + location.search); }, [location.pathname, location.search]);
  const section = location.pathname.split("/")[1];
  const active = section === "applications" ? "/candidates" : "/" + section;
  return (
    // The shell is the viewport: the sidebar stays, the content pane scrolls.
    <div className="flex h-dvh flex-col md:flex-row">
      <AppNav title="Recruit" icon="briefcase" active={active} groups={[{ items: NAV }]}
        onNavigate={item => navigate(item.href ?? "/dashboard")}>
        <a className="link text-[0.8125rem] text-muted" href="/careers" target="_blank" rel="noopener">
          View the careers site
        </a>
      </AppNav>

      <main className="min-h-0 min-w-0 flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<Job />} />
          <Route path="/candidates" element={<Candidates />} />
          <Route path="/candidates/:id" element={<Candidate />} />
          <Route path="/applications/:id" element={<Candidate />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/activity" element={<ActivityFeed />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}
