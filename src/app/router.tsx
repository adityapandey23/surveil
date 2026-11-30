import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import SetupPage from "@/features/environments/SetupPage";
import EcsComparePage from "@/features/config-compare/EcsComparePage";
import LambdaComparePage from "@/features/config-compare/LambdaComparePage";
import LogsPage from "@/features/logs/LogsPage";
import SettingsPage from "@/features/settings/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/setup" replace /> },
      { path: "setup", element: <SetupPage /> },
      { path: "ecs", element: <EcsComparePage /> },
      { path: "lambda", element: <LambdaComparePage /> },
      { path: "logs", element: <LogsPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
]);
