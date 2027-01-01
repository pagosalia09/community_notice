import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Layouts
import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout";

// Common Components
import ProtectedRoute from "./components/common/ProtectedRoute";

// Home Page
import Home from "./pages/Home";

// Admin Pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminForgotPassword from "./pages/admin/ForgotPassword";
import AdminDashboard from "./pages/admin/Dashboard";
import ManageUser from "./pages/admin/ManageUser";
import ManageCategory from "./pages/admin/ManageCategory";
import ManageNotice from "./pages/admin/ManageNotice";
import NoticeApproval from "./pages/admin/NoticeApproval";
import NoticeHistory from "./pages/admin/NoticeHistory";
import ActivityLogs from "./pages/admin/ActivityLogs";
import AdminNotifications from "./pages/admin/Notifications";
import AdminProfile from "./pages/admin/MyProfile";
import AdminChangePassword from "./pages/admin/ChangePassword";

// User Pages
import UserRegistration from "./pages/user/UserRegistration";
import UserLogin from "./pages/user/UserLogin";
import UserDashboard from "./pages/user/Dashboard";
import NoticeBoard from "./pages/user/NoticeBoard";
import NoticeDetails from "./pages/user/NoticeDetails";
import SubmitNotice from "./pages/user/SubmitNotice";
import MyNotices from "./pages/user/MyNotices";
import SavedNotices from "./pages/user/SavedNotices";
import UserNotifications from "./pages/user/Notifications";
import UserProfile from "./pages/user/MyProfile";
import UserChangePassword from "./pages/user/ChangePassword";

const App = () => {
  return (
    <Routes>
      {/* Welcome Page */}
      <Route path="/" element={<Home />} />

      {/* Public Routes */}
      <Route path="/login" element={<UserLogin />} />
      <Route path="/register" element={<UserRegistration />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/admin-forgot-password" element={<AdminForgotPassword />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<ManageUser />} />
        <Route path="categories" element={<ManageCategory />} />
        <Route path="notices" element={<ManageNotice />} />
        <Route path="notice-approval" element={<NoticeApproval />} />
        <Route path="notice-history" element={<NoticeHistory />} />
        <Route path="activity-logs" element={<ActivityLogs />} />
        <Route path="notifications" element={<AdminNotifications />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="change-password" element={<AdminChangePassword />} />
      </Route>

      {/* User Routes */}
      <Route
        path="/user"
        element={
          <ProtectedRoute allowedRole="user">
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<UserDashboard />} />
        <Route path="notices" element={<NoticeBoard />} />
        <Route path="notice/:id" element={<NoticeDetails />} />
        <Route path="submit-notice" element={<SubmitNotice />} />
        <Route path="my-notices" element={<MyNotices />} />
        <Route path="saved-notices" element={<SavedNotices />} />
        <Route path="notifications" element={<UserNotifications />} />
        <Route path="profile" element={<UserProfile />} />
        <Route path="change-password" element={<UserChangePassword />} />
      </Route>

      {/* Not Found Page */}
      <Route path="*" element={<h2>404 - Page Not Found</h2>} />
    </Routes>
  );
};

export default App;
