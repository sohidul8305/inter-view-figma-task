import { createBrowserRouter } from "react-router";
import Rootlayout from '../Layout/Rootlayout'
import Home from "../page/Home/Home";
import About from "../page/Home/About/AboutSection";
import Project from "../page/Project/Project";
import Team from "../page/Team/Team";
import Contact from "../page/Contact/Contact";
import Services from "../Components/Navbar/Service/Service";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Rootlayout,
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
