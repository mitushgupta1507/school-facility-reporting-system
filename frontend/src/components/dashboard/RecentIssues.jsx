import {
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
} from "react-icons/hi";

const defaultIssues = [
  {
    id: "#ISS-1001",
    title: "Broken Classroom Bench",
    location: "Room A-203",
    status: "Pending",
    priority: "High",
  },
  {
    id: "#ISS-1002",
    title: "Water Leakage",
    location: "Second Floor",
    status: "In Progress",
    priority: "Medium",
  },
  {
    id: "#ISS-1003",
    title: "Projector Not Working",
    location: "Computer Lab",
    status: "Resolved",
    priority: "Low",
  },
  {
    id: "#ISS-1004",
    title: "Broken Window Glass",
    location: "Library",
    status: "Pending",
    priority: "High",
  },
];

const statusStyles = {
  Pending: {
    color: "bg-red-100 text-red-600",
    icon: <HiOutlineExclamationCircle size={16} />,
  },
  "In Progress": {
    color: "bg-amber-100 text-amber-600",
    icon: <HiOutlineClock size={16} />,
  },
  Resolved: {
    color: "bg-emerald-100 text-emerald-600",
    icon: <HiOutlineCheckCircle size={16} />,
  },
};

const priorityStyles = {
  High: "bg-red-100 text-red-600",
  Medium: "bg-amber-100 text-amber-600",
  Low: "bg-emerald-100 text-emerald-600",
};

const RecentIssues = ({
  issues = defaultIssues,
}) => {
  return (
    <div className="rounded-[32px] border border-white/60 bg-white/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Recent Issues
          </h2>

          <p className="mt-1 text-slate-500">
            Latest maintenance reports
          </p>
        </div>

        <button className="rounded-xl bg-indigo-100 px-5 py-2 font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white">
          View All
        </button>
      </div>

      <div className="space-y-5">
        {issues.map((issue) => (
          <div
            key={issue.id}
            className="flex flex-col gap-5 rounded-2xl border border-slate-100 p-5 transition hover:border-indigo-300 hover:shadow-lg lg:flex-row lg:items-center lg:justify-between"
          >
            <div>
              <h3 className="font-bold text-slate-900">
                {issue.title}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {issue.id} • {issue.location}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <span
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                  statusStyles[issue.status].color
                }`}
              >
                {statusStyles[issue.status].icon}

                {issue.status}
              </span>

              <span
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  priorityStyles[issue.priority]
                }`}
              >
                {issue.priority}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentIssues;