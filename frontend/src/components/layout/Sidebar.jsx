import { NavLink } from "react-router-dom";
import {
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

const Sidebar = () => {
  return (
    <aside className="sticky top-24 hidden h-fit w-72 overflow-hidden rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-[0_25px_70px_rgba(15,23,42,.08)] backdrop-blur-3xl lg:block">
      <div className="mb-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-3xl font-black text-white shadow-xl">
          SF
        </div>

        <h2 className="mt-6 text-center text-2xl font-black text-slate-900">
          Dashboard
        </h2>

        <p className="mt-2 text-center text-sm text-slate-500">
          School Facility Reporting Portal
        </p>
      </div>

      <nav className="space-y-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-4 rounded-2xl px-5 py-4 font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-xl"
                    : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                }`
              }
            >
              <Icon
                size={22}
                className="transition-transform duration-300 group-hover:scale-110"
              />

              {item.title}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-10 rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 p-6 text-white shadow-2xl">
        <h3 className="text-xl font-black">
          Need Help?
        </h3>

        <p className="mt-3 text-sm leading-7 text-indigo-100">
          Contact the maintenance team for immediate
          assistance regarding any reported issue.
        </p>

        <button className="mt-6 w-full rounded-2xl bg-white py-3 font-semibold text-indigo-700 transition hover:-translate-y-1">
          Contact Support
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;