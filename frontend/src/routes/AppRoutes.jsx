import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "../pages/public/LandingPage";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";

import Profile from "../pages/user/Profile";
import Workers from "../pages/user/Workers";
import WorkerDetails from "../pages/user/WorkerDetails";
import ReportIssue from "../pages/user/ReportIssue";
import IssueHistory from "../pages/user/IssueHistory";

import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageWorkers from "../pages/admin/ManageWorkers";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageBookings from "../pages/admin/ManageBookings";

import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
<Route
  path="/"
  element={<LandingPage />}
/>
     {/* User */}
<Route element={<MainLayout />}>
  <Route
    path="/profile"
    element={<Profile />}
  />

  <Route
    path="/workers"
    element={<Workers />}
  />

  <Route
    path="/workers/:id"
    element={<WorkerDetails />}
  />

  <Route
    path="/report-issue"
    element={<ReportIssue />}
  />

  <Route
    path="/issue-history"
    element={<IssueHistory />}
  />
</Route>

      {/* Admin */}
      <Route
        path="/admin"
        element={<Navigate to="/admin/dashboard" replace />}
      />

      <Route
        path="/admin/dashboard"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/workers"
        element={<ManageWorkers />}
      />

      <Route
        path="/admin/users"
        element={<ManageUsers />}
      />

      <Route
        path="/admin/bookings"
        element={<ManageBookings />}
      />

      {/* 404 */}
      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
};

export default AppRoutes;