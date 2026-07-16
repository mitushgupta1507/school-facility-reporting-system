import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  HiOutlineClipboardDocumentList,
  HiOutlinePhoto,
  HiOutlineClock,
  HiOutlineBell,
  HiOutlineChartPie,
  HiOutlineShieldCheck,
  HiOutlineUsers,
  HiOutlineSparkles,
} from "react-icons/hi2";

const features = [
  {
    title: "Report Issues",
    description:
      "Report damaged classrooms, benches, toilets, electrical faults and infrastructure issues within seconds.",
    icon: HiOutlineClipboardDocumentList,
    color: "from-indigo-600 to-blue-600",
  },
  {
    title: "Upload Images",
    description:
      "Attach multiple images for better verification and quicker maintenance decisions.",
    icon: HiOutlinePhoto,
    color: "from-sky-500 to-cyan-500",
  },
  {
    title: "Live Status",
    description:
      "Track reports from Pending to Assigned, In Progress and Resolved in real time.",
    icon: HiOutlineClock,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Notifications",
    description:
      "Receive instant updates whenever administrators change repair status.",
    icon: HiOutlineBell,
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Analytics",
    description:
      "Beautiful dashboards with graphs, statistics and maintenance insights.",
    icon: HiOutlineChartPie,
    color: "from-emerald-500 to-green-500",
  },
  {
    title: "Secure Access",
    description:
      "Role-based authentication keeps administrators and users completely separated.",
    icon: HiOutlineShieldCheck,
    color: "from-pink-500 to-rose-500",
  },
];

const stats = [
  {
    value: 250,
    suffix: "+",
    label: "Schools",
  },
  {
    value: 18000,
    suffix: "+",
    label: "Users",
  },
  {
    value: 98,
    suffix: "%",
    label: "Resolution Rate",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Availability",
  },
];

const Features = () => {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-700">
            <HiOutlineSparkles />
            PREMIUM FEATURES
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
            Built For Modern Schools
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Every feature has been carefully designed to provide a seamless,
            modern and transparent infrastructure management experience.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group relative overflow-hidden rounded-[30px] border border-white/60 bg-white/75 p-8 shadow-xl backdrop-blur-3xl"
              >
                <div
                  className={`absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${item.color} opacity-10 transition-all duration-700 group-hover:scale-150`}
                />

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} text-white shadow-xl`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-24 overflow-hidden rounded-[36px] border border-white/60 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-10 shadow-2xl">
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className="text-center text-white"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xl">
                  <HiOutlineUsers size={30} />
                </div>

                <h3 className="mt-6 text-5xl font-black">
                  <CountUp
                    end={item.value}
                    duration={2.5}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                  {item.suffix}
                </h3>

                <p className="mt-3 text-lg font-medium text-indigo-100">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;