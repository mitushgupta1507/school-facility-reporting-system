import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineMenuAlt3,
  HiOutlineX,
  HiOutlineUserCircle,
  HiOutlineBell,
} from "react-icons/hi";

const navLinks = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "Workers",
    path: "/workers",
  },
  {
    title: "Report Issue",
    path: "/report-issue",
  },
  {
    title: "Issue History",
    path: "/issue-history",
  },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/30 bg-white/70 backdrop-blur-3xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-xl font-black text-white shadow-xl">
            SF
          </div>

          <div>
            <h2 className="text-xl font-black text-slate-900">
              SchoolFix
            </h2>

            <p className="text-xs text-slate-500">
              Facility Reporting
            </p>
          </div>
        </Link>

        {/* Desktop */}

        <nav className="hidden items-center gap-3 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-xl px-5 py-3 font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg"
                    : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                }`
              }
            >
              {item.title}
            </NavLink>
          ))}
        </nav>

        {/* Right */}

        <div className="hidden items-center gap-4 lg:flex">
          <button className="relative rounded-xl bg-slate-100 p-3 transition hover:bg-indigo-100">
            <HiOutlineBell
              size={22}
              className="text-slate-700"
            />

            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>
          </button>

          <Link
            to="/profile"
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-lg transition hover:border-indigo-500"
          >
            <HiOutlineUserCircle
              size={34}
              className="text-indigo-600"
            />

            <div>
              <h4 className="font-bold text-slate-900">
                Profile
              </h4>

              <p className="text-xs text-slate-500">
                View Account
              </p>
            </div>
          </Link>
        </div>

        {/* Mobile */}

        <button
          onClick={() =>
            setMobileOpen(!mobileOpen)
          }
          className="rounded-xl bg-slate-100 p-3 lg:hidden"
        >
          {mobileOpen ? (
            <HiOutlineX size={26} />
          ) : (
            <HiOutlineMenuAlt3 size={26} />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            className="border-t border-slate-100 bg-white lg:hidden"
          >
            <div className="space-y-3 p-6">
              {navLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() =>
                    setMobileOpen(false)
                  }
                  className={({ isActive }) =>
                    `block rounded-xl px-5 py-4 font-semibold ${
                      isActive
                        ? "bg-indigo-600 text-white"
                        : "hover:bg-indigo-50"
                    }`
                  }
                >
                  {item.title}
                </NavLink>
              ))}

              <Link
                to="/profile"
                className="block rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-4 text-center font-semibold text-white"
              >
                My Profile
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;