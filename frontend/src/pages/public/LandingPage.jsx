import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import Hero from "../../components/home/Hero";
import TrustedStats from "../../components/home/TrustedStats";
import BentoFeatures from "../../components/home/BentoFeatures";
import Features from "../../components/home/Features";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import WorkingProcess from "../../components/home/WorkingProcess";
import Stats from "../../components/home/Stats";
import Testimonials from "../../components/home/Testimonials";
import TrustedSchools from "../../components/home/TrustedSchools";
import FAQ from "../../components/home/FAQ";
import CTA from "../../components/home/CTA";
import ScrollPages from "../../components/home/ScrollPages";
import BackToTop from "../../components/home/BackToTop";

const LandingPage = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-indigo-50/30 to-cyan-50/30 text-slate-900">
      <Navbar />

      <main>
        <Hero />

        <TrustedStats />

        
      </main>

      <Footer />

      <BackToTop />
    </div>
  );
};

export default LandingPage;