import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  HiArrowRight,
  HiOutlineShieldCheck,
  HiOutlineClipboardCheck,
  HiOutlineChartBar,
} from "react-icons/hi";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#fbfdff] via-[#f7fbff] to-[#eef8ff]">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="absolute right-0 top-40 h-[420px] w-[420px] rounded-full bg-sky-400/20 blur-3xl" />

        <div className="absolute left-1/2 bottom-0 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10">
  <div className="grid items-center gap-20 lg:grid-cols-2">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1"
        >
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-indigo-200 bg-white/70 px-5 py-2 backdrop-blur-xl shadow-lg">
            <span className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></span>

            <span className="text-sm font-semibold text-slate-700">
              Smart Infrastructure Monitoring Platform
            </span>
          </div>

          <h1 className="text-5xl font-black leading-tight text-slate-900 md:text-6xl xl:text-7xl">
            Report.
            <br />

            Track.
            <br />

            <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Improve Schools.
            </span>
          </h1>

          <div className="mt-8 h-12 text-2xl font-semibold text-indigo-700">
            <TypeAnimation
              sequence={[
                "Report damaged classrooms.",
                1500,
                "Track repair progress.",
                1500,
                "Increase transparency.",
                1500,
                "Maintain better schools.",
                1500,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
            />
          </div>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            A premium digital platform that enables parents, teachers and
            school authorities to report infrastructure issues, monitor repair
            progress in real time and maintain a safer learning environment.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <button className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 px-8 py-4 font-semibold text-white shadow-2xl shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-1 hover:scale-105">
              Report an Issue

              <HiArrowRight className="transition-transform group-hover:translate-x-1" />
            </button>

            <button className="rounded-2xl border border-slate-300 bg-white/70 px-8 py-4 font-semibold text-slate-800 backdrop-blur-xl transition-all duration-300 hover:border-indigo-500 hover:bg-white hover:shadow-xl">
              Explore Dashboard
            </button>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-xl backdrop-blur-xl">
              <HiOutlineShieldCheck
                className="text-indigo-600"
                size={34}
              />

              <h3 className="mt-4 text-lg font-bold">
                Secure Reporting
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Safe authentication with complete transparency.
              </p>
            </div>

            <div className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-xl backdrop-blur-xl">
              <HiOutlineClipboardCheck
                className="text-blue-600"
                size={34}
              />

              <h3 className="mt-4 text-lg font-bold">
                Live Tracking
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Monitor every repair request from start to finish.
              </p>
            </div>

            <div className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-xl backdrop-blur-xl">
              <HiOutlineChartBar
                className="text-cyan-600"
                size={34}
              />

              <h3 className="mt-4 text-lg font-bold">
                Analytics
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Powerful dashboards with actionable insights.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-1 items-center justify-center"
        >
          <div className="relative w-full max-w-xl">
            <div className="rounded-[36px] border border-white/60 bg-white/70 p-8 shadow-[0_30px_80px_rgba(79,70,229,0.15)] backdrop-blur-3xl">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Total Reports
                  </p>

                  <h2 className="mt-2 text-4xl font-black text-slate-900">
                    1,284
                  </h2>
                </div>

                <div className="rounded-2xl bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                  +24%
                </div>
              </div>

              <div className="space-y-5">
                {[
                  {
                    title: "Broken Classroom Window",
                    status: "Resolved",
                    color: "bg-emerald-500",
                  },
                  {
                    title: "Water Leakage",
                    status: "In Progress",
                    color: "bg-amber-500",
                  },
                  {
                    title: "Damaged Bench",
                    status: "Pending",
                    color: "bg-red-500",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div>
                      <h4 className="font-bold text-slate-800">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-sm text-slate-500">
                        Infrastructure Issue
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`h-3 w-3 rounded-full ${item.color}`}
                      />

                      <span className="font-semibold text-slate-700">
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              animate={{
                y: [-12, 12, -12],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="absolute left-10 top-10 rounded-3xl border border-white/60 bg-white/80 px-6 py-5 shadow-xl backdrop-blur-xl"
            >
              <p className="text-sm text-slate-500">
                Resolution Rate
              </p>

              <h3 className="mt-2 text-3xl font-black text-indigo-600">
                98%
              </h3>
            </motion.div>

            <motion.div
              animate={{
                y: [10, -10, 10],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
              className="absolute right-10 bottom-12 rounded-3xl border border-white/60 bg-white/80 px-6 py-5 shadow-xl backdrop-blur-xl"
            >
              <p className="text-sm text-slate-500">
                Active Schools
              </p>

              <h3 className="mt-2 text-3xl font-black text-blue-600">
                250+
              </h3>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
    </section>
  );
};

export default Hero;