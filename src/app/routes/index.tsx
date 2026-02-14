import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "@/shared/components/layout/MainLayout";
import LoginPage from "@/features/auth/pages/LoginPage";
import DashboardPage from "@/features/auth/pages/DashboardPage";
import PrivateRoute from "@/shared/components/layout/PrivateRoute";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      {
        path: "/dashboard",
        element: (
          <PrivateRoute>
            <DashboardPage />
          </PrivateRoute>
        ),
      },
      { path: "*", element: <LoginPage /> },
    ],
  },
]);
