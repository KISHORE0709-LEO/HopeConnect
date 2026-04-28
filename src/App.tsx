import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider, Route, createRoutesFromElements } from "react-router-dom";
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
import NgoAuth from "./pages/auth/NgoAuth.tsx";
import CommunityAuth from "./pages/auth/CommunityAuth.tsx";
import { ProtectedRoute } from "./components/auth/ProtectedRoute.tsx";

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
import Profile from "./pages/dashboard/Profile.tsx";

const queryClient = new QueryClient();

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />}>
      <Route path="/" element={<Index />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/impact" element={<Impact />} />
      <Route path="/join-us" element={<JoinUs />} />
      <Route path="/about" element={<About />} />
      <Route path="/legal" element={<Legal />} />
      <Route path="/login" element={<Login />} />
      <Route path="/auth/ngo" element={<NgoAuth />} />
      <Route path="/auth/community" element={<CommunityAuth />} />
      <Route path="/dashboard" element={<MainDashboard />} />
      <Route path="/dashboard/volunteer" element={<VolunteerDashboard />} />
      <Route path="/dashboard/member" element={<ProtectedRoute allowedRoles={["COMMUNITY"]}><MemberDashboard /></ProtectedRoute>} />
      <Route path="/dashboard/report" element={<ProtectedRoute allowedRoles={["COMMUNITY"]}><ReportIssue /></ProtectedRoute>} />
      <Route path="/dashboard/my-requests" element={<ProtectedRoute allowedRoles={["COMMUNITY"]}><MyRequests /></ProtectedRoute>} />
      <Route path="/dashboard/updates" element={<ProtectedRoute allowedRoles={["COMMUNITY"]}><StatusUpdates /></ProtectedRoute>} />
      <Route path="/dashboard/impact" element={<ImpactDashboard />} />
      <Route path="/dashboard/map" element={<CommunityMap />} />
      <Route path="/dashboard/opportunities" element={<Opportunities />} />
      <Route path="/dashboard/missions" element={<MyMissions />} />
      <Route path="/dashboard/activity" element={<ActivityLog />} />
      <Route path="/dashboard/profile" element={<Profile />} />
      <Route path="/dashboard/matching" element={<MatchingEngine />} />
      <Route path="/dashboard/volunteers" element={<Volunteers />} />
      <Route path="/dashboard/insights" element={<OperationalInsights />} />
      <Route path="/dashboard/tasks" element={<ProtectedRoute allowedRoles={["NGO"]}><TaskManagement /></ProtectedRoute>} />
      <Route path="/dashboard/volunteer-pool" element={<ProtectedRoute allowedRoles={["NGO"]}><VolunteerPool /></ProtectedRoute>} />
      <Route path="/dashboard/ngo" element={<ProtectedRoute allowedRoles={["NGO"]}><NgoDashboard /></ProtectedRoute>} />
      <Route path="/dashboard/ngo/issues" element={<ProtectedRoute allowedRoles={["NGO"]}><NgoIssues /></ProtectedRoute>} />
      <Route path="/dashboard/data-sources" element={<ProtectedRoute allowedRoles={["NGO"]}><DataSources /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Route>
  ),
  { future: { v7_startTransition: true, v7_relativeSplatPath: true } }
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <RouterProvider router={router} />
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
