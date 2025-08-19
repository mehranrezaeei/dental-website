import { createBrowserRouter } from "react-router-dom";
import HomePage from "src/pages/Home/HomePage";
import ServicesPage from "./pages/Services/ServicesPage";
import MainLayout from "./layout/MainLayout";
import AboutUs from "./pages/AboutUs/AboutUs";
import ContactPage from "./pages/Contact/ContactPage";
import Login from "./pages/account/Login";
import Register from "./pages/account/Register";
import PanelLayout from "./layout/PanelLayout";
import Dashboard from "./pages/profile/main/Dashboard";
import ReservationPage from "./pages/profile/reservation/ReservationPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "/services", element: <ServicesPage /> },
      { path: "/aboutus", element: <AboutUs /> },
      { path: "/contact", element: <ContactPage /> },
    ],
  },
  {
    path: "/account/login",
    element: <Login />,
  },
  {
    path: "/account/register",
    element: <Register />,
  },
  {
    path: "/profile",
    element: <PanelLayout />,
    children: [
      {
        index: true,
        // path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "reservation",
        element: <ReservationPage />,
      },
    ],
  },
]);

export default router;
