import {
  HiOutlineBadgeCheck,
  HiOutlineBriefcase,
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineLocationMarker,
  HiOutlinePhone,
  HiOutlineStar,
  HiOutlineUser,
} from "react-icons/hi";

import Avatar from "../../components/common/Avatar";
import PageHeader from "../../components/common/PageHeader";
import PrimaryButton from "../../components/common/PrimaryButton";
import SecondaryButton from "../../components/common/SecondaryButton";
import StatCard from "../../components/common/StatCard";

const WorkerDetails = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-cyan-50/30 px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <PageHeader
          title="Worker Details"
          subtitle="View complete information about the assigned maintenance worker."
          breadcrumbs={[
            {
              label: "Workers",
              path: "/workers",
            },
            {
              label: "Worker Details",
            },
          ]}
        />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="overflow-hidden rounded-[34px] border border-white/60 bg-white/80 p-8 shadow-xl backdrop-blur-3xl">
            <div className="flex flex-col items-center text-center">
              <Avatar
                name="Rahul Sharma"
                size="xl"
                online
              />

              <h2 className="mt-6 text-3xl font-black text-slate-900">
                Rahul Sharma
              </h2>

              <p className="mt-2 text-lg font-semibold text-indigo-600">
                Maintenance Supervisor
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-emerald-700">
                <HiOutlineBadgeCheck />
                Verified Worker
              </div>

              <div className="mt-8 w-full space-y-4">
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                  <HiOutlinePhone
                    size={22}
                    className="text-indigo-600"
                  />

                  <span className="font-medium">
                    +91 9876543210
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                  <HiOutlineLocationMarker
                    size={22}
                    className="text-indigo-600"
                  />

                  <span className="font-medium">
                    Ghaziabad, Uttar Pradesh
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                  <HiOutlineBriefcase
                    size={22}
                    className="text-indigo-600"
                  />

                  <span className="font-medium">
                    6 Years Experience
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                  <HiOutlineClock
                    size={22}
                    className="text-indigo-600"
                  />

                  <span className="font-medium">
                    Available Today
                  </span>
                </div>
              </div>

              <div className="mt-8 flex w-full gap-4">
                <PrimaryButton
                  className="flex-1"
                >
                  Assign Task
                </PrimaryButton>

                <SecondaryButton
                  className="flex-1"
                >
                  Contact
                </SecondaryButton>
              </div>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-2">
            <div className="grid gap-6 md:grid-cols-3">
              <StatCard
                title="Completed Jobs"
                value={245}
                icon={HiOutlineBriefcase}
                color="from-indigo-600 to-blue-600"
              />

              <StatCard
                title="Rating"
                value={4.9}
                icon={HiOutlineStar}
                color="from-amber-500 to-orange-500"
              />

              <StatCard
                title="Experience"
                value={6}
                suffix=" Years"
                icon={HiOutlineCalendar}
                color="from-emerald-500 to-green-600"
              />
            </div>

            <div className="rounded-[34px] border border-white/60 bg-white/80 p-8 shadow-xl backdrop-blur-3xl">
              <h2 className="text-3xl font-black text-slate-900">
                About Worker
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                Rahul Sharma is an experienced maintenance professional
                specializing in school infrastructure management. He has worked
                on classroom repairs, plumbing, electrical maintenance,
                furniture restoration and campus safety improvements. Known for
                timely completion of work and high-quality service, Rahul has
                consistently maintained excellent ratings from school
                administrators.
              </p>
            </div>

            <div className="rounded-[34px] border border-white/60 bg-white/80 p-8 shadow-xl backdrop-blur-3xl">
              <h2 className="text-3xl font-black text-slate-900">
                Skills
              </h2>

              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  "Electrical",
                  "Plumbing",
                  "Furniture Repair",
                  "Painting",
                  "Carpentry",
                  "Classroom Maintenance",
                  "Equipment Installation",
                  "Safety Inspection",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3 font-semibold text-white shadow-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[34px] border border-white/60 bg-white/80 p-8 shadow-xl backdrop-blur-3xl">
              <h2 className="mb-8 text-3xl font-black text-slate-900">
                Recent Activity
              </h2>

              <div className="space-y-5">
                {[
                  "Repaired damaged classroom benches.",
                  "Resolved water leakage issue.",
                  "Completed electrical wiring maintenance.",
                  "Installed new classroom whiteboards.",
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 rounded-2xl bg-slate-50 p-5"
                  >
                    <div className="mt-1 rounded-full bg-indigo-600 p-2 text-white">
                      <HiOutlineUser size={18} />
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-800">
                        {activity}
                      </h4>

                      <p className="mt-1 text-sm text-slate-500">
                        Completed successfully.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerDetails;