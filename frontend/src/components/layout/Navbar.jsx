import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Features", href: "#" },
  { title: "How It Works", href: "#" },
  { title: "Testimonials", href: "#" },
  { title: "FAQ", href: "#" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "backdrop-blur-2xl bg-white/80 shadow-lg border-b border-slate-200/60"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link
            to="/"
            className="flex items-center gap-3 select-none"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 text-xl font-bold text-white shadow-xl shadow-indigo-500/30">
              S
            </div>

            <div>
              <h2 className="text-xl font-black tracking-tight text-slate-900">
                SchoolFix
              </h2>

              <p className="-mt-1 text-xs font-medium text-slate-500">
                Repair Tracking Portal
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                className="relative text-[15px] font-semibold text-slate-700 transition hover:text-indigo-600"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <button className="rounded-xl px-5 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-100">
              Login
            </button>

            <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-xl shadow-indigo-500/30 transition hover:scale-105">
              Report Issue
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-xl bg-white p-3 shadow-md lg:hidden"
          >
            {isOpen ? (
              <HiOutlineX size={24} />
            ) : (
              <HiOutlineMenuAlt3 size={24} />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] bg-white"
          >
            <div className="flex h-20 items-center justify-between border-b px-6">
              <h2 className="text-xl font-black">
                SchoolFix
              </h2>

              <button
                onClick={() => setIsOpen(false)}
                className="rounded-xl bg-slate-100 p-3"
              >
                <HiOutlineX size={24} />
              </button>
            </div>

            <div className="flex flex-col px-8 pt-10">
              {navLinks.map((item) => (
                <Link
                  key={item.title}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className="border-b py-5 text-lg font-semibold text-slate-700"
                >
                  {item.title}
                </Link>
              ))}

              <button className="mt-8 rounded-xl border py-3 font-semibold">
                Login
              </button>

              <button className="mt-4 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-3 font-semibold text-white">
                Report Issue
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;