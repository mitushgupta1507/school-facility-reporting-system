import { Outlet, NavLink } from "react-router-dom";
import {
  HiOutlineViewGrid,
  HiOutlineUsers,
  HiOutlineClipboardList,
  HiOutlineUserGroup,
  HiOutlineLogout,
} from "react-icons/hi";

import Navbar from "../components/Navbar";

const menuItems = [
  {
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: HiOutlineViewGrid,
  },
  {
    title: "Manage Users",
    path: "/admin/users",
    icon: HiOutlineUsers,
  },
  {
    title: "Manage Workers",
    path: "/admin/workers",
    icon: HiOutlineUserGroup,
  },
  {
    title: "Manage Issues",
    path: "/admin/bookings",
    icon: HiOutlineClipboardList,
  },
];

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-cyan-50/30">
      <Navbar />

      <div className="mx-auto flex max-w-7xl gap-8 px-6 py-8">
        <aside className="sticky top-28 hidden h-fit w-72 overflow-hidden rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-xl backdrop-blur-3xl lg:block">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-slate-900">
              Admin Panel
            </h2>

            <p className="mt-2 text-slate-500">
              School Facility Portal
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
                    `flex items-center gap-4 rounded-2xl px-5 py-4 font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-xl"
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

          <button
            className="
              mt-10
              flex
              w-full
              items-center
              justify-center
              gap-3
              rounded-2xl
              bg-red-500
              px-5
              py-4
              font-semibold
              text-white
              transition-all
              duration-300
              hover:bg-red-600
            "
          >
            <HiOutlineLogout size={20} />

            Logout
          </button>
        </aside>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;