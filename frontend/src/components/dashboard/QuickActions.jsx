import { Link } from "react-router-dom";
import {
  HiOutlinePlus,
  HiOutlineUserAdd,
  HiOutlineClipboardList,
  HiOutlineChartBar,
} from "react-icons/hi";

const actions = [
  {
    title: "Report Issue",
    description: "Create a new maintenance report.",
    icon: HiOutlinePlus,
    path: "/report-issue",
    color: "from-indigo-600 to-blue-600",
  },
  {
    title: "Manage Workers",
    description: "Assign and update workers.",
    icon: HiOutlineUserAdd,
    path: "/admin/workers",
    color: "from-emerald-500 to-green-600",
  },
  {
    title: "View Issues",
    description: "Monitor all reported issues.",
    icon: HiOutlineClipboardList,
    path: "/issue-history",
    color: "from-amber-500 to-orange-500",
  },
  {
    title: "Analytics",
    description: "Dashboard reports & insights.",
    icon: HiOutlineChartBar,
    path: "/admin/dashboard",
    color: "from-purple-600 to-pink-500",
  },
];

const QuickActions = () => {
  return (
    <div className="rounded-[32px] border border-white/60 bg-white/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl">
      <div className="mb-8">
        <h2 className="text-2xl font-black text-slate-900">
          Quick Actions
        </h2>

        <p className="mt-2 text-slate-500">
          Frequently used administrator shortcuts.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              to={action.path}
              className="group rounded-3xl border border-slate-100 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${action.color} text-white shadow-xl transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon size={30} />
              </div>

              <h3 className="mt-6 text-xl font-black text-slate-900">
                {action.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                {action.description}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;