import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../Layout/RootLayout";

// Pages
import Home from "../page/Home/Home";
import Project from "../page/Project/Project";
import Team from "../page/Team/AdminTeamForm";
import Contact from "../page/Contact/Contact";
import Services from "../Components/Navbar/Service/Service";
import About from "../page/About/About";
import List_Member from "../page/List/List_Member";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <h1 className="text-white text-center mt-20">404: Page Not Found</h1>,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "services", element: <Services /> },
      { path: "projects", element: <Project /> },
      { path: "team", element: <Team /> },
      { path: "contact", element: <Contact /> },
      { path: "list_member", element: <List_Member /> },
    ],
  },
]);
