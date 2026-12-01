import React, { lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import { Dashboard } from "./pages/Dashboard";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ForgotPassword } from "./pages/ForgotPassword";
import { ResetPassword } from "./pages/ResetPassword";
import { PublicMenu } from "./pages/PublicMenu";

import AuthCallback from "./pages/auth/AuthCallback";

import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";

const OverviewView = lazy(() =>
  import("./pages/Dashboard/Views/OverviewView").then((m) => ({ default: m.OverviewView }))
);
const RestaurantView = lazy(() =>
  import("./pages/Dashboard/Views/RestaurantView").then((m) => ({ default: m.RestaurantView }))
);
const MenuView = lazy(() =>
  import("./pages/Dashboard/Views/MenuView").then((m) => ({ default: m.MenuView }))
);
const InactiveView = lazy(() =>
  import("./pages/Dashboard/Views/InactiveView").then((m) => ({ default: m.InactiveView }))
);
const HistoryView = lazy(() =>
  import("./pages/Dashboard/Views/HistoryView").then((m) => ({ default: m.HistoryView }))
);
const StaffView = lazy(() =>
  import("./pages/Dashboard/Views/StaffView").then((m) => ({ default: m.StaffView }))
);
const AdminView = lazy(() =>
  import("./pages/Dashboard/Views/AdminView").then((m) => ({ default: m.AdminView }))
);
const JoinView = lazy(() =>
  import("./pages/Dashboard/Views/JoinView").then((m) => ({ default: m.JoinView }))
);
const RequestsView = lazy(() =>
  import("./pages/Dashboard/Views/RequestsView").then((m) => ({ default: m.RequestsView }))
);
const MyRestaurantView = lazy(() =>
  import("./pages/Dashboard/Views/MyRestaurantView").then((m) => ({ default: m.MyRestaurantView }))
);
const EmployeesView = lazy(() =>
  import("./pages/Dashboard/Views/EmployeesView").then((m) => ({ default: m.EmployeesView }))
);
const CondimentsView = lazy(() =>
  import("./pages/Dashboard/Views/CondimentsView").then((m) => ({ default: m.CondimentsView }))
);
const UnitesView = lazy(() =>
  import("./pages/Dashboard/Views/UnitesView").then((m) => ({ default: m.UnitesView }))
);
const OrdersView = lazy(() =>
  import("./pages/Dashboard/Views/OrdersView").then((m) => ({ default: m.OrdersView }))
);
const ApproView = lazy(() =>
  import("./pages/Dashboard/Views/ApproView").then((m) => ({ default: m.ApproView }))
);
const ApproBoissonView = lazy(() =>
  import("./pages/Dashboard/Views/ApproBoissonView").then((m) => ({ default: m.ApproBoissonView }))
);
const BoissonsView = lazy(() =>
  import("./pages/Dashboard/Views/BoissonsView").then((m) => ({ default: m.BoissonsView }))
);
const RepasView = lazy(() =>
  import("./pages/Dashboard/Views/RepasView").then((m) => ({ default: m.RepasView }))
);

const DashboardSection: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    className="p-4 sm:p-8"
  >
    {children}
  </motion.div>
);

const OverviewRoute: React.FC = () => {
  const navigate = useNavigate();
  return <OverviewView onSeeAllOrders={() => navigate("/dashboard/orders")} />;
};

const UnderConstructionView: React.FC = () => (
  <div className="p-8 text-center text-text-secondary-light dark:text-text-secondary-dark font-medium">
    Section en cours de construction...
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          <Route path="/explore" element={<PublicMenu />} />

          {/* OAuth Callback */}
          <Route path="/auth/callback" element={<AuthCallback />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<OverviewRoute />} />
            <Route path="resto-restaurants" element={<DashboardSection><RestaurantView /></DashboardSection>} />
            <Route path="menu" element={<DashboardSection><MenuView /></DashboardSection>} />
            <Route path="resto-menu" element={<DashboardSection><MenuView /></DashboardSection>} />
            <Route path="resto-inactive" element={<DashboardSection><InactiveView /></DashboardSection>} />
            <Route path="resto-history" element={<DashboardSection><HistoryView /></DashboardSection>} />
            <Route path="resto-staff" element={<DashboardSection><StaffView /></DashboardSection>} />
            <Route path="resto-admin" element={<DashboardSection><AdminView /></DashboardSection>} />
            <Route path="affiliation-join" element={<DashboardSection><JoinView /></DashboardSection>} />
            <Route path="affiliation-requests" element={<DashboardSection><RequestsView /></DashboardSection>} />
            <Route path="affiliation-my-restaurant" element={<DashboardSection><MyRestaurantView /></DashboardSection>} />
            <Route path="affiliation-employees" element={<DashboardSection><EmployeesView /></DashboardSection>} />
            <Route path="condiments-list" element={<DashboardSection><CondimentsView /></DashboardSection>} />
            <Route path="condiments-unites" element={<DashboardSection><UnitesView /></DashboardSection>} />
            <Route path="orders" element={<DashboardSection><OrdersView /></DashboardSection>} />
            <Route path="cuisine-appro" element={<DashboardSection><ApproView /></DashboardSection>} />
            <Route path="cuisine-appro-boisson" element={<DashboardSection><ApproBoissonView /></DashboardSection>} />
            <Route path="cuisine-boissons" element={<DashboardSection><BoissonsView /></DashboardSection>} />
            <Route path="cuisine-repas" element={<DashboardSection><RepasView /></DashboardSection>} />
            <Route path="*" element={<UnderConstructionView />} />
          </Route>

          {/* Default */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
