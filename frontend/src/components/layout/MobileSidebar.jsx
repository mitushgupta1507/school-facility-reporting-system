import { AnimatePresence, motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  HiOutlineX,
  HiOutlineHome,
  HiOutlineClipboardCheck,
  HiOutlineClock,
  HiOutlineUsers,
  HiOutlineUser,
  HiOutlineCog,
} from "react-icons/hi";

const menuItems = [
  {
    title: "Home",
    path: "/",
    icon: HiOutlineHome,
  },
  {
    title: "Report Issue",
    path: "/report-issue",
    icon: HiOutlineClipboardCheck,
  },
  {
    title: "Issue History",
    path: "/issue-history",
    icon: HiOutlineClock,
  },
  {
    title: "Workers",
    path: "/workers",
    icon: HiOutlineUsers,
  },
  {
    title: "Profile",
    path: "/profile",
    icon: HiOutlineUser,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: HiOutlineCog,
  },
];

const MobileSidebar = ({
  open,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          />

          <motion.aside
            initial={{
              x: "-100%",
            }}
            animate={{
              x: 0,
            }}
            exit={{
              x: "-100%",
            }}
            transition={{
              type: "spring",
              damping: 25,
            }}
            className="fixed left-0 top-0 z-50 flex h-screen w-80 flex-col bg-white shadow-2xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-xl font-black text-white">
                  SF
                </div>

                <div>
                  <h2 className="text-xl font-black text-slate-900">
                    SchoolFix
                  </h2>

                  <p className="text-xs text-slate-500">
                    Dashboard
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="rounded-xl bg-slate-100 p-3 transition hover:bg-red-100"
              >
                <HiOutlineX size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <nav className="space-y-3">
                {menuItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-4 rounded-2xl px-5 py-4 font-semibold transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-xl"
                            : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                        }`
                      }
                    >
                      <Icon size={22} />

                      {item.title}
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-slate-100 p-6">
              <button className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 py-4 font-semibold text-white shadow-xl transition hover:-translate-y-1">
                Logout
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileSidebar;