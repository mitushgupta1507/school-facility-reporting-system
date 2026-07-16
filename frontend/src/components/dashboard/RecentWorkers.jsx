import {
  HiOutlineBadgeCheck,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlineEye,
} from "react-icons/hi";

const defaultWorkers = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Electrical Expert",
    phone: "+91 9876543210",
    location: "Block A",
    verified: true,
    status: "Available",
  },
  {
    id: 2,
    name: "Amit Kumar",
    role: "Plumbing Specialist",
    phone: "+91 9876543201",
    location: "Block B",
    verified: true,
    status: "Busy",
  },
  {
    id: 3,
    name: "Rohit Singh",
    role: "Furniture Repair",
    phone: "+91 9876543202",
    location: "Block C",
    verified: false,
    status: "Available",
  },
];

const statusStyle = {
  Available: "bg-emerald-100 text-emerald-600",
  Busy: "bg-red-100 text-red-600",
};

const RecentWorkers = ({
  workers = defaultWorkers,
}) => {
  return (
    <div className="rounded-[32px] border border-white/60 bg-white/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Recent Workers
          </h2>

          <p className="mt-2 text-slate-500">
            Latest verified maintenance staff.
          </p>
        </div>

        <button className="rounded-xl bg-indigo-100 px-5 py-2 font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white">
          View All
        </button>
      </div>

      <div className="space-y-5">
        {workers.map((worker) => (
          <div
            key={worker.id}
            className="flex flex-col gap-5 rounded-3xl border border-slate-100 p-5 transition hover:border-indigo-300 hover:shadow-lg lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-2xl font-black text-white shadow-lg">
                {worker.name.charAt(0)}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {worker.name}
                  </h3>

                  {worker.verified && (
                    <HiOutlineBadgeCheck
                      className="text-emerald-500"
                      size={20}
                    />
                  )}
                </div>

                <p className="text-slate-500">
                  {worker.role}
                </p>

                <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <HiOutlinePhone />
                    {worker.phone}
                  </span>

                  <span className="flex items-center gap-1">
                    <HiOutlineLocationMarker />
                    {worker.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  statusStyle[worker.status]
                }`}
              >
                {worker.status}
              </span>

              <button className="rounded-xl bg-indigo-100 p-3 text-indigo-600 transition hover:bg-indigo-600 hover:text-white">
                <HiOutlineEye size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentWorkers;