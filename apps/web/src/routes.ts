import { createBrowserRouter, redirect } from "react-router";
import { DashboardLayout } from "./layouts/dashboard-layout";
import { LocaleLayout } from "./layouts/locale-layout";
import { defaultLocale } from "./lib/locales";
import { ContentPage } from "./pages/content-page";
import { DevicesPage } from "./pages/devices-page";
import { FeedbackPage } from "./pages/feedback-page";
import { LocationsPage } from "./pages/locations-page";
import { OverviewPage } from "./pages/overview-page";
import { ReportsPage } from "./pages/reports-page";
import { SettingsPage } from "./pages/settings-page";

export const router = createBrowserRouter([
  {
    path: "/",
    loader: () => redirect(`/${defaultLocale}`),
  },
  {
    path: "/:locale",
    Component: LocaleLayout,
    children: [
      {
        Component: DashboardLayout,
        children: [
          { index: true, Component: OverviewPage },
          { path: "locations", Component: LocationsPage },
          { path: "devices", Component: DevicesPage },
          { path: "feedback", Component: FeedbackPage },
          { path: "content", Component: ContentPage },
          { path: "reports", Component: ReportsPage },
          { path: "settings", Component: SettingsPage },
        ],
      },
    ],
  },
]);
