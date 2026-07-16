import {
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineUserAdd,
  HiOutlineClipboardCheck,
} from "react-icons/hi";

const defaultActivities = [
  {
    id: 1,
    icon: <HiOutlineClipboardCheck size={20} />,
    title: "New maintenance issue reported",
    description: "Broken classroom bench in Room A-203.",
    time: "5 minutes ago",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    id: 2,
    icon: <HiOutlineUserAdd size={20} />,
    title: "Worker assigned",
    description: "Rahul Sharma assigned to Water Leakage issue.",
    time: "20 minutes ago",
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    id: 3,
    icon: <HiOutlineClock size={20} />,
    title: "Issue status updated",
    description: "Electrical repair moved to In Progress.",
    time: "1 hour ago",
    color: "bg-amber-100 text-amber-600",
  },
  {
    id: 4,
    icon: <HiOutlineCheckCircle size={20} />,
    title: "Issue resolved",
    description: "Library window repaired successfully.",
    time: "2 hours ago",
    color: "bg-emerald-100 text-emerald-600",
  },
];

const RecentActivities = ({
  activities = defaultActivities,
}) => {
  return (
    <div className="rounded-[32px] border border-white/60 bg-white/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Recent Activities
          </h2>

          <p className="mt-1 text-slate-500">
            Latest actions across the portal
          </p>
        </div>

        <button className="rounded-xl bg-indigo-100 px-5 py-2 font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white">
          View All
        </button>
      </div>

      <div className="space-y-6">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex gap-5"
          >
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${activity.color}`}
            >
              {activity.icon}
            </div>

            <div className="flex-1 border-b border-slate-100 pb-6 last:border-none last:pb-0">
              <div className="flex flex-col justify-between gap-2 md:flex-row">
                <div>
                  <h3 className="font-bold text-slate-900">
                    {activity.title}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {activity.description}
                  </p>
                </div>

                <span className="whitespace-nowrap text-sm font-medium text-slate-400">
                  {activity.time}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivities;