import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { Layout } from "@/components/layout/Layout";

// Public pages
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import HowItWorks from "./pages/public/HowItWorks.tsx";
import Impact from "./pages/public/Impact.tsx";
import JoinUs from "./pages/public/JoinUs.tsx";
import About from "./pages/public/About.tsx";
import Legal from "./pages/public/Legal.tsx";
import Login from "./pages/auth/Login.tsx";

// Protected Dashboard pages
import MainDashboard from "./pages/dashboard/MainDashboard.tsx";
import ImpactDashboard from "./pages/dashboard/ImpactDashboard.tsx";
import CommunityMap from "./pages/dashboard/CommunityMap.tsx";
import MatchingEngine from "./pages/dashboard/MatchingEngine.tsx";
import Volunteers from "./pages/dashboard/Volunteers.tsx";
import OperationalInsights from "./pages/dashboard/OperationalInsights.tsx";
import TaskManagement from "./pages/dashboard/TaskManagement.tsx";
import MemberDashboard from "./pages/dashboard/MemberDashboard.tsx";
import ReportIssue from "./pages/dashboard/ReportIssue.tsx";
import MyRequests from "./pages/dashboard/MyRequests.tsx";
import StatusUpdates from "./pages/dashboard/StatusUpdates.tsx";
import NgoDashboard from "./pages/dashboard/NgoDashboard.tsx";
import NgoIssues from "./pages/dashboard/NgoIssues.tsx";
import DataSources from "./pages/dashboard/DataSources.tsx";
import VolunteerPool from "./pages/dashboard/VolunteerPool.tsx";
import VolunteerDashboard from "./pages/dashboard/VolunteerDashboard.tsx";
import Opportunities from "./pages/dashboard/Opportunities.tsx";
import MyMissions from "./pages/dashboard/MyMissions.tsx";
import ActivityLog from "./pages/dashboard/ActivityLog.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/impact" element={<Impact />} />
              <Route path="/join-us" element={<JoinUs />} />
              <Route path="/about" element={<About />} />
              <Route path="/legal" element={<Legal />} />
              <Route path="/login" element={<Login />} />

              {/* Protected Routes */}
              <Route path="/dashboard" element={<MainDashboard />} />
              <Route path="/dashboard/volunteer" element={<VolunteerDashboard />} />
              <Route path="/dashboard/member" element={<MemberDashboard />} />
              <Route path="/dashboard/report" element={<ReportIssue />} />
              <Route path="/dashboard/my-requests" element={<MyRequests />} />
              <Route path="/dashboard/updates" element={<StatusUpdates />} />
              <Route path="/dashboard/impact" element={<ImpactDashboard />} />
              <Route path="/dashboard/map" element={<CommunityMap />} />
              <Route path="/dashboard/opportunities" element={<Opportunities />} />
              <Route path="/dashboard/missions" element={<MyMissions />} />
              <Route path="/dashboard/activity" element={<ActivityLog />} />
              <Route path="/dashboard/matching" element={<MatchingEngine />} />
              <Route path="/dashboard/volunteers" element={<Volunteers />} />
              <Route path="/dashboard/insights" element={<OperationalInsights />} />
              <Route path="/dashboard/tasks" element={<TaskManagement />} />
              <Route path="/dashboard/volunteer-pool" element={<VolunteerPool />} />
              <Route path="/dashboard/ngo" element={<NgoDashboard />} />
              <Route path="/dashboard/ngo/issues" element={<NgoIssues />} />
              <Route path="/dashboard/data-sources" element={<DataSources />} />

              {/* Catch-all */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
