import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import HomeView from "./views/HomeView.jsx";
import ProfilesView from "./views/ProfilesView.jsx";
import ProfileView from "./views/ProfileView.jsx";
import FourOFourView from "./views/FourOFourView.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeView />,
    errorElement: <FourOFourView />,
  },
  {
    path: "/profiles",
    element: <ProfilesView />,
    children: [
      {
        path: "/profiles/:profileId",
        element: <ProfileView />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
