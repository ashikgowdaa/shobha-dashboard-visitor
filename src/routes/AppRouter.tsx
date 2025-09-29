import { createBrowserRouter } from "react-router";
import AuthLayout from "../pages/auth/AuthLayout";
import AuthRoute from "../components/auth/AuthRoute";
import Login from "../pages/auth/Login";
import Notfound from "../pages/Notfound";
import Overview from "../pages/dashboard/Overview";
import VisitorForm from "../pages/dashboard/VisitorForm";
import VisitorStatus from "../pages/dashboard/VisitorStatus";
import VisitorReport from "../pages/dashboard/VisitorReport";
import Dashboard from "../components/layout/Dashboard";
import PendingRequest from "../pages/dashboard/PendingRequest";
import Usercreation from "../pages/dashboard/Usercreation";
import SecurityPendingRequest from "../pages/dashboard/SecurityEdit";

export const router = createBrowserRouter([
  {
    path: "/auth",
    Component: AuthLayout,
    children: [{ path: "login", Component: Login }],
  },

  {
    path: "/",
    Component: () => (
      <AuthRoute>
        <Dashboard />
      </AuthRoute>
    ),
    children: [
      { index: true, Component: Overview },
      { path: "visitor-form", Component: VisitorForm },
      { path: "visitor-report", Component: VisitorReport },
      { path: "pending-request", Component: PendingRequest },
      { path: "request-status", Component: VisitorStatus },
      { path: "user-creation", Component: Usercreation },
      { path: "security-creation", Component: SecurityPendingRequest },
    ],
  },

  {
    path: "*",
    element: <Notfound />,
  },
]);
