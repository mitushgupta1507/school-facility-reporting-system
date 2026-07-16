import {
  HiOutlineBell,
  HiOutlineSearch,
  HiOutlineRefresh,
} from "react-icons/hi";

const DashboardHeader = ({
  title = "Admin Dashboard",
  subtitle = "Welcome back! Here's what's happening today.",
  onRefresh,
}) => {
  return (
    <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h1 className="text-4xl font-black text-slate-900">
          {title}
        </h1>

        <p className="mt-2 text-slate-500">
          {subtitle}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="relative">
          <HiOutlineSearch
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="w-72 rounded-2xl border border-slate-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
        </div>

        <button
          onClick={onRefresh}
          className="rounded-2xl border border-slate-200 bg-white p-3 shadow-md transition hover:border-indigo-500 hover:text-indigo-600"
        >
          <HiOutlineRefresh size={22} />
        </button>

        <button className="relative rounded-2xl border border-slate-200 bg-white p-3 shadow-md transition hover:border-indigo-500 hover:text-indigo-600">
          <HiOutlineBell size={22} />

          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;