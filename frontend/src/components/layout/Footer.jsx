import { Link } from "react-router-dom";
import {
  HiOutlineLocationMarker,
  HiOutlineMail,
  HiOutlinePhone,
} from "react-icons/hi";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const quickLinks = [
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

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />

      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-14 lg:grid-cols-4">
          {/* Brand */}

          <div>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-2xl font-black">
                SF
              </div>

              <div>
                <h2 className="text-2xl font-black">
                  SchoolFix
                </h2>

                <p className="text-sm text-slate-400">
                  Facility Reporting Portal
                </p>
              </div>
            </div>

            <p className="mt-8 leading-8 text-slate-400">
              A modern web platform for reporting,
              tracking and resolving school
              infrastructure issues with complete
              transparency and efficiency.
            </p>

            <div className="mt-8 flex gap-4">
              {[FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub].map(
                (Icon, index) => (
                  <button
                    key={index}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-blue-600"
                  >
                    <Icon />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="mb-8 text-xl font-bold">
              Quick Links
            </h3>

            <div className="space-y-5">
              {quickLinks.map((link) => (
                <Link
                  key={link.title}
                  to={link.path}
                  className="block text-slate-400 transition hover:translate-x-2 hover:text-white"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}

          <div>
            <h3 className="mb-8 text-xl font-bold">
              Contact
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <HiOutlineLocationMarker
                  size={22}
                  className="mt-1 text-cyan-400"
                />

                <p className="text-slate-400">
                  School Campus,
                  <br />
                  Ghaziabad,
                  Uttar Pradesh,
                  India
                </p>
              </div>

              <div className="flex items-center gap-4">
                <HiOutlineMail
                  size={20}
                  className="text-cyan-400"
                />

                <span className="text-slate-400">
                  support@schoolfix.com
                </span>
              </div>

              <div className="flex items-center gap-4">
                <HiOutlinePhone
                  size={20}
                  className="text-cyan-400"
                />

                <span className="text-slate-400">
                  +91 9876543210
                </span>
              </div>
            </div>
          </div>

          {/* Newsletter */}

          <div>
            <h3 className="mb-8 text-xl font-bold">
              Newsletter
            </h3>

            <p className="mb-6 text-slate-400">
              Subscribe to receive updates,
              maintenance announcements and new
              platform features.
            </p>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4 text-white outline-none transition focus:border-indigo-500"
            />

            <button className="mt-5 w-full rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 py-4 font-semibold shadow-xl transition hover:-translate-y-1">
              Subscribe
            </button>
          </div>
        </div>

        <div className="mt-16 border-t border-slate-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
            <p className="text-slate-500">
              © {new Date().getFullYear()} SchoolFix.
              All Rights Reserved.
            </p>

            <div className="flex gap-8 text-slate-500">
              <button className="transition hover:text-white">
                Privacy Policy
              </button>

              <button className="transition hover:text-white">
                Terms & Conditions
              </button>

              <button className="transition hover:text-white">
                Help Center
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;