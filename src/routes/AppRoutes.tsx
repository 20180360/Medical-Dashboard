import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../components/layout/DashboardLayout";
import Reports from "../pages/dashboard/Reports";
import Login from "../pages/sections/Login";
import ForgotPassword from "../pages/sections/ForgotPassword";
import ChangePassword from "../pages/sections/ChangePassword";


const AppRoutes = () => {
  return (
    <Routes>

      {/* Redirect */}
      <Route
        path="/"
        element={<Navigate to="/login" />}
      />

      {/* Auth */}
      <Route path="/login" element={<Login/>} />

      <Route
        path="/forgot-password"
        element={<ForgotPassword/>}
      />

      {/* Protected Dashboard Layout */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout/>
          </ProtectedRoute>
        }
      >
        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<Reports/>}
        />

        {/* Change Password */}
        <Route
          path="/change-password"
          element={<ChangePassword/>}
        />

        {/* Reports */}
        <Route
  path="/reports"
  element={<Reports />}
/>

      
      </Route>
    </Routes>
  );
};

export default AppRoutes;