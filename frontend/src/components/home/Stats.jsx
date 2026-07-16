import { motion } from "framer-motion";
import CountUp from "react-countup";
import Marquee from "react-fast-marquee";
import {
  HiOutlineBuildingOffice2,
  HiOutlineClipboardDocumentCheck,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineUserGroup,
  HiOutlineChartBar,
} from "react-icons/hi2";

const stats = [
  {
    icon: HiOutlineBuildingOffice2,
    value: 250,
    suffix: "+",
    label: "Schools",
    color: "from-indigo-600 to-blue-600",
  },
  {
    icon: HiOutlineUserGroup,
    value: 18500,
    suffix: "+",
    label: "Registered Users",
    color: "from-cyan-500 to-sky-500",
  },
  {
    icon: HiOutlineClipboardDocumentCheck,
    value: 6200,
    suffix: "+",
    label: "Issues Reported",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: HiOutlineClock,
    value: 2100,
    suffix: "+",
    label: "Repairs In Progress",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: HiOutlineCheckCircle,
    value: 5900,
    suffix: "+",
    label: "Issues Resolved",
    color: "from-emerald-500 to-green-500",
  },
  {
    icon: HiOutlineChartBar,
    value: 98,
    suffix: "%",
    label: "Success Rate",
    color: "from-pink-500 to-rose-500",
  },
];

const marqueeItems = [
  "Fast Reporting",
  "Role Based Access",
  "Live Tracking",
  "Notifications",
  "Premium Dashboard",
  "Analytics",
  "Image Upload",
  "Repair Monitoring",
];

const Stats = () => {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-700">
            LIVE PLATFORM STATISTICS
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
            Numbers That Reflect Excellence
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            A transparent maintenance ecosystem helping schools resolve
            infrastructure issues quickly and efficiently.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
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
                className="group relative overflow-hidden rounded-[34px] border border-white/70 bg-white/75 p-8 shadow-xl backdrop-blur-3xl"
              >
                <div
                  className={`absolute -right-16 -top-16 h-52 w-52 rounded-full bg-gradient-to-br ${item.color} opacity-10 transition-all duration-700 group-hover:scale-150`}
                />

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} text-white shadow-xl`}
                >
                  <Icon size={30} />
                </div>

                <h2 className="mt-8 text-5xl font-black text-slate-900">
                  <CountUp
                    end={item.value}
                    duration={2.5}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                  {item.suffix}
                </h2>

                <p className="mt-4 text-lg font-semibold text-slate-700">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-20 overflow-hidden rounded-[30px] border border-white/70 bg-white/70 shadow-xl backdrop-blur-3xl">
          <Marquee
            gradient={false}
            speed={40}
            pauseOnHover
          >
            {marqueeItems.map((item, index) => (
              <div
                key={index}
                className="mx-8 flex items-center gap-4 py-6"
              >
                <div className="h-3 w-3 rounded-full bg-indigo-600"></div>

                <span className="text-lg font-semibold text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default Stats;