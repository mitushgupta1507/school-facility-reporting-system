import {
  HiOutlineEye,
  HiOutlinePencilAlt,
  HiOutlineTrash,
  HiOutlineBadgeCheck,
} from "react-icons/hi";

const defaultWorkers = [
  {
    id: "WRK-101",
    name: "Rahul Sharma",
    category: "Electrical",
    experience: "5 Years",
    status: "Available",
    verified: true,
  },
  {
    id: "WRK-102",
    name: "Amit Kumar",
    category: "Plumbing",
    experience: "3 Years",
    status: "Busy",
    verified: true,
  },
  {
    id: "WRK-103",
    name: "Rohit Singh",
    category: "Furniture",
    experience: "7 Years",
    status: "Available",
    verified: false,
  },
];

const statusColor = {
  Available: "bg-emerald-100 text-emerald-600",
  Busy: "bg-red-100 text-red-600",
};

const WorkerTable = ({
  workers = defaultWorkers,
}) => {
  return (
    <div className="overflow-hidden rounded-[32px] border border-white/60 bg-white/80 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl">
      <div className="flex items-center justify-between border-b border-slate-100 px-8 py-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Worker Management
          </h2>

          <p className="mt-1 text-slate-500">
            View and manage all maintenance workers.
          </p>
        </div>

        <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-1">
          Add Worker
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-5 text-left text-sm font-bold uppercase text-slate-500">
                Worker ID
              </th>

              <th className="px-6 py-5 text-left text-sm font-bold uppercase text-slate-500">
                Name
              </th>

              <th className="px-6 py-5 text-left text-sm font-bold uppercase text-slate-500">
                Category
              </th>

              <th className="px-6 py-5 text-left text-sm font-bold uppercase text-slate-500">
                Experience
              </th>

              <th className="px-6 py-5 text-left text-sm font-bold uppercase text-slate-500">
                Status
              </th>

              <th className="px-6 py-5 text-center text-sm font-bold uppercase text-slate-500">
                Verified
              </th>

              <th className="px-6 py-5 text-center text-sm font-bold uppercase text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {workers.map((worker) => (
              <tr
                key={worker.id}
                className="border-b border-slate-100 transition hover:bg-indigo-50/40"
              >
                <td className="px-6 py-5 font-semibold text-indigo-600">
                  {worker.id}
                </td>

                <td className="px-6 py-5 font-semibold text-slate-900">
                  {worker.name}
                </td>

                <td className="px-6 py-5 text-slate-600">
                  {worker.category}
                </td>

                <td className="px-6 py-5 text-slate-600">
                  {worker.experience}
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      statusColor[worker.status]
                    }`}
                  >
                    {worker.status}
                  </span>
                </td>

                <td className="px-6 py-5 text-center">
                  {worker.verified ? (
                    <HiOutlineBadgeCheck
                      size={24}
                      className="mx-auto text-emerald-500"
                    />
                  ) : (
                    <span className="text-slate-400">
                      —
                    </span>
                  )}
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

export default WorkerTable;