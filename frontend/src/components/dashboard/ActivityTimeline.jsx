import {
  HiOutlineClipboardCheck,
  HiOutlineUserGroup,
  HiOutlineClock,
  HiOutlineCheckCircle,
} from "react-icons/hi";

const timeline = [
  {
    title: "Issue Reported",
    description:
      "Broken classroom bench reported by a teacher.",
    time: "09:10 AM",
    color: "bg-indigo-500",
    icon: <HiOutlineClipboardCheck size={18} />,
  },
  {
    title: "Assigned to Worker",
    description:
      "Maintenance worker Rahul Sharma assigned.",
    time: "09:45 AM",
    color: "bg-blue-500",
    icon: <HiOutlineUserGroup size={18} />,
  },
  {
    title: "Work In Progress",
    description:
      "Repair work has started successfully.",
    time: "10:30 AM",
    color: "bg-amber-500",
    icon: <HiOutlineClock size={18} />,
  },
  {
    title: "Issue Resolved",
    description:
      "Maintenance completed and verified.",
    time: "11:50 AM",
    color: "bg-emerald-500",
    icon: <HiOutlineCheckCircle size={18} />,
  },
];

const ActivityTimeline = () => {
  return (
    <div className="rounded-[32px] border border-white/60 bg-white/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl">
      <div className="mb-8">
        <h2 className="text-2xl font-black text-slate-900">
          Activity Timeline
        </h2>

        <p className="mt-2 text-slate-500">
          Track every stage of an issue lifecycle.
        </p>
      </div>

      <div className="relative ml-4 border-l-2 border-indigo-100">
        {timeline.map((item, index) => (
          <div
            key={index}
            className="relative mb-10 pl-10 last:mb-0"
          >
            <div
              className={`absolute -left-[18px] flex h-9 w-9 items-center justify-center rounded-full ${item.color} text-white shadow-lg`}
            >
              {item.icon}
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-5 transition hover:shadow-lg">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">
                  {item.title}
                </h3>

                <span className="text-sm font-medium text-slate-400">
                  {item.time}
                </span>
              </div>

              <p className="mt-3 leading-7 text-slate-500">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityTimeline;