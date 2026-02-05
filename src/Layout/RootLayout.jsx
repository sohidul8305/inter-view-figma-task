import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Navbar/Footer/Footer";

const RootLayout = () => {
  const location = useLocation();

  const showNavbarRoutes = ["/services", "/projects", "/team", "/contact", "/about"];
  const shouldShowNavbar = showNavbarRoutes.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {shouldShowNavbar && (
        // bg-[#0b0e14] দিন যাতে ব্যানারের কালো রঙের সাথে মিশে যায়
        <div className="w-full bg-[#0b0e14] pt-8"> 
           <Navbar />
        </div>
      )}

      <main className="flex-grow">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
};

export default RootLayout;