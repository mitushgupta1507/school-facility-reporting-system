import {
  HiOutlineEye,
  HiOutlinePencilAlt,
  HiOutlineTrash,
} from "react-icons/hi";

const defaultIssues = [
  {
    id: "#ISS-1001",
    title: "Broken Classroom Bench",
    category: "Furniture",
    priority: "High",
    status: "Pending",
  },
  {
    id: "#ISS-1002",
    title: "Water Leakage",
    category: "Plumbing",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: "#ISS-1003",
    title: "Projector Not Working",
    category: "Electrical",
    priority: "Low",
    status: "Resolved",
  },
];

const statusColor = {
  Pending: "bg-red-100 text-red-600",
  "In Progress": "bg-amber-100 text-amber-600",
  Resolved: "bg-emerald-100 text-emerald-600",
};

const priorityColor = {
  High: "bg-red-100 text-red-600",
  Medium: "bg-amber-100 text-amber-600",
  Low: "bg-emerald-100 text-emerald-600",
};

const IssueTable = ({
  issues = defaultIssues,
}) => {
  return (
    <div className="overflow-hidden rounded-[32px] border border-white/60 bg-white/80 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl">
      <div className="flex items-center justify-between border-b border-slate-100 px-8 py-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Issue Management
          </h2>

          <p className="mt-1 text-slate-500">
            Manage all reported maintenance issues.
          </p>
        </div>

        <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-1">
          Add Issue
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-5 text-left text-sm font-bold uppercase text-slate-500">
                Issue ID
              </th>

              <th className="px-6 py-5 text-left text-sm font-bold uppercase text-slate-500">
                Title
              </th>

              <th className="px-6 py-5 text-left text-sm font-bold uppercase text-slate-500">
                Category
              </th>

              <th className="px-6 py-5 text-left text-sm font-bold uppercase text-slate-500">
                Priority
              </th>

              <th className="px-6 py-5 text-left text-sm font-bold uppercase text-slate-500">
                Status
              </th>

              <th className="px-6 py-5 text-center text-sm font-bold uppercase text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {issues.map((issue) => (
              <tr
                key={issue.id}
                className="border-b border-slate-100 transition hover:bg-indigo-50/40"
              >
                <td className="px-6 py-5 font-semibold text-indigo-600">
                  {issue.id}
                </td>

                <td className="px-6 py-5 font-semibold text-slate-900">
                  {issue.title}
                </td>

                <td className="px-6 py-5 text-slate-600">
                  {issue.category}
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      priorityColor[issue.priority]
                    }`}
                  >
                    {issue.priority}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      statusColor[issue.status]
                    }`}
                  >
                    {issue.status}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <div className="flex justify-center gap-3">
                    <button className="rounded-xl bg-indigo-100 p-3 text-indigo-600 transition hover:bg-indigo-600 hover:text-white">
                      <HiOutlineEye size={18} />
                    </button>

                    <button className="rounded-xl bg-amber-100 p-3 text-amber-600 transition hover:bg-amber-500 hover:text-white">
                      <HiOutlinePencilAlt size={18} />
                    </button>

                    <button className="rounded-xl bg-red-100 p-3 text-red-600 transition hover:bg-red-500 hover:text-white">
                      <HiOutlineTrash size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IssueTable;