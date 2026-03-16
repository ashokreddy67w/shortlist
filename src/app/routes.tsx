import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { ActorProfile } from "./components/ActorProfile";
import { CastingFeed } from "./components/CastingFeed";
import { TalentDiscovery } from "./components/TalentDiscovery";
import { ApplicationsDashboard } from "./components/ApplicationsDashboard";
import { MessagingScreen } from "./components/MessagingScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: CastingFeed },
      { path: "profile", Component: ActorProfile },
      { path: "feed", Component: CastingFeed },
      { path: "discover", Component: TalentDiscovery },
      { path: "applications", Component: ApplicationsDashboard },
      { path: "messages", Component: MessagingScreen },
    ],
  },
]);
