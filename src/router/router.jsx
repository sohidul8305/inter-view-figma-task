import { createBrowserRouter } from "react-router-dom";
import Home from "../page/Home/Home";
import Project from "../page/Project/Project";
import Team from "../page/Team/Team";
import Contact from "../page/Contact/Contact";
import Services from "../Components/Navbar/Service/Service";
import RootLayout from "../Layout/RootLayout";
import About from "../page/About/About"


export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },

      {
        path:  "/about",
        Component: About,
      },
      {
        path:  "/services",
        Component: Services,
      },
      {
        path:  "/projects",
        Component: Project,
      },
      {
        path:  "/team",
        Component: Team,
      },
      {
        path:  "/contact",
        Component: Contact,
      },


    ]
  },
]);
