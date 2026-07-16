import {
  HiOutlineClipboardDocumentCheck,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineUserGroup,
  HiOutlineChartBar,
  HiOutlineBuildingOffice2,
  HiOutlineArrowTrendingUp,
} from "react-icons/hi2";

import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/common/StatCard";
import ProgressBar from "../../components/common/ProgressBar";
import NotificationCard from "../../components/common/NotificationCard";
import StatusBadge from "../../components/common/StatusBadge";
import PriorityBadge from "../../components/common/PriorityBadge";
import PrimaryButton from "../../components/common/PrimaryButton";

const recentIssues = [
  {
    id: "ISS-1021",
    title: "Broken Classroom Bench",
    priority: "Medium",
    status: "Assigned",
  },
  {
    id: "ISS-1022",
    title: "Electrical Wiring Fault",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "ISS-1023",
    title: "Water Leakage",
    priority: "High",
    status: "Pending",
  },
  {
    id: "ISS-1024",
    title: "Library Window Repair",
    priority: "Low",
    status: "Resolved",
  },
];

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-cyan-50/30 px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <PageHeader
          title="Admin Dashboard"
          subtitle="Monitor school maintenance activities, workers and issue resolution from one place."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Reports"
            value={1248}
            icon={HiOutlineClipboardDocumentCheck}
            color="from-indigo-600 to-blue-600"
            change="+12%"
          />

          <StatCard
            title="Pending Issues"
            value={86}
            icon={HiOutlineClock}
            color="from-amber-500 to-orange-500"
            change="+5%"
          />

          <StatCard
            title="Resolved"
            value={1124}
            icon={HiOutlineCheckCircle}
            color="from-emerald-500 to-green-600"
            change="+18%"
          />

          <StatCard
            title="Active Workers"
            value={42}
            icon={HiOutlineUserGroup}
            color="from-cyan-500 to-blue-600"
            change="+4%"
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <div className="rounded-[34px] border border-white/60 bg-white/80 p-8 shadow-xl backdrop-blur-3xl">
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-3xl font-black text-slate-900">
                  Performance Overview
                </h2>

                <HiOutlineChartBar
                  size={34}
                  className="text-indigo-600"
                />
              </div>

              <div className="space-y-7">
                <ProgressBar
                  label="Issue Resolution"
                  value={92}
                />

                <ProgressBar
                  label="Worker Availability"
                  value={84}
                  color="from-cyan-500 to-blue-600"
                />

                <ProgressBar
                  label="Parent Satisfaction"
                  value={96}
                  color="from-emerald-500 to-green-600"
                />

                <ProgressBar
                  label="School Infrastructure"
                  value={89}
                  color="from-purple-500 to-indigo-600"
                />
              </div>
            </div>

            <div className="rounded-[34px] border border-white/60 bg-white/80 p-8 shadow-xl backdrop-blur-3xl">
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-3xl font-black text-slate-900">
                  Recent Issues
                </h2>

                <PrimaryButton>
                  View All
                </PrimaryButton>
              </div>

              <div className="space-y-5">
                {recentIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="flex flex-col gap-5 rounded-3xl border border-slate-100 bg-slate-50 p-6 md:flex-row md:items-center md:justify-between"
                  >
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {issue.title}
                      </h3>

                      <p className="mt-2 text-slate-500">
                        {issue.id}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <PriorityBadge
                        priority={issue.priority}
                      />

                      <StatusBadge
                        status={issue.status}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <NotificationCard
              type="warning"
              title="Urgent Attention"
              message="5 high-priority maintenance requests are waiting for worker assignment."
              time="5 min ago"
            />

            <NotificationCard
              type="success"
              title="Today's Progress"
              message="28 maintenance requests have been successfully completed today."
              time="Today"
            />

            <div className="rounded-[34px] border border-white/60 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-2xl">
              <HiOutlineBuildingOffice2 size={44} />

              <h2 className="mt-6 text-3xl font-black">
                School Health Score
              </h2>

              <h1 className="mt-6 text-7xl font-black">
                94%
              </h1>

              <p className="mt-5 leading-7 text-indigo-100">
                Infrastructure quality has improved significantly compared to
                the previous month.
              </p>

              <div className="mt-8 flex items-center gap-3 text-lg font-semibold">
                <HiOutlineArrowTrendingUp />

                +11% This Month
              </div>
            </div>

            <NotificationCard
              type="info"
              title="System Update"
              message="All maintenance modules are operating normally."
              time="Just Now"
            />

            <NotificationCard
              type="error"
              title="Action Required"
              message="Two maintenance requests have crossed the expected resolution deadline."
              time="15 min ago"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;