import Hero from "../../components/home/Hero";
import BentoFeatures from "../../components/home/BentoFeatures";
import Stats from "../../components/home/Stats";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import WorkingProcess from "../../components/home/WorkingProcess";
import TrustedSchools from "../../components/home/TrustedSchools";
import TrustedStats from "../../components/home/TrustedStats";
import Features from "../../components/home/Features";
import Testimonials from "../../components/home/Testimonials";
import FAQ from "../../components/home/FAQ";
import CTA from "../../components/home/CTA";
import ScrollPages from "../../components/home/ScrollPages";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import BackToTop from "../../components/home/BackToTop";

const LandingPage = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-28 top-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>

        <div className="absolute right-0 top-72 h-[420px] w-[420px] rounded-full bg-sky-400/20 blur-3xl"></div>

        <div className="absolute bottom-0 left-1/2 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl"></div>

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#1e293b 0.8px, transparent 0.8px)",
            backgroundSize: "26px 26px",
          }}
        />
      </div>

      <Navbar />

      <main className="relative">
        <Hero />

        <TrustedSchools />

        <TrustedStats />

        <BentoFeatures />

        <Features />

        <Stats />

        <WorkingProcess />

        <WhyChooseUs />

        <ScrollPages />

        <Testimonials />

        <FAQ />

        <CTA />
      </main>

      <Footer />

      <BackToTop />
    </div>
  );
};

export default LandingPage;