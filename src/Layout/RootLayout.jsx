import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Navbar/Footer/Footer";

const RootLayout = () => {
  const location = useLocation();

  // যেসব page এ Navbar দেখাবে না
  const hideNavbarRoutes = ["/", "/about", "/contact"];

  return (
    <>
      {!hideNavbarRoutes.includes(location.pathname) && <Navbar />}
      <Outlet />
      <Footer />
    </>
  );
};

export default RootLayout;
