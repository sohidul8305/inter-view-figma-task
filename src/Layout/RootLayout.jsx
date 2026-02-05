import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Navbar/Footer/Footer";

const RootLayout = () => {
  const location = useLocation();


  const showNavbarRoutes = ["/services", "/projects", "/team"];

  const shouldShowNavbar = showNavbarRoutes.includes(location.pathname);

  return (
    <>
      {shouldShowNavbar && <Navbar />}

      <main>
        <Outlet />
      </main>
      
      <Footer />
    </>
  );
};

export default RootLayout;