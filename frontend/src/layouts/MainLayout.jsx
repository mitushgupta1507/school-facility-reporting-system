import { Outlet } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import BackToTop from "../components/home/BackToTop";

const MainLayout = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-indigo-50/30 to-cyan-50/30">
      <Navbar />

      <main className="min-h-[calc(100vh-160px)]">
        <Outlet />
      </main>

      <Footer />

      <BackToTop />
    </div>
  );
};

export default MainLayout;