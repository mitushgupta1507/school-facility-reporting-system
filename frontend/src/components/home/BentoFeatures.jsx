import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  HiOutlineClipboardCheck,
  HiOutlineCamera,
  HiOutlineBell,
  HiOutlineChartBar,
  HiOutlineShieldCheck,
  HiOutlineClock,
} from "react-icons/hi";

const cards = [
  {
    title: "Smart Issue Reporting",
    description:
      "Teachers and parents can report infrastructure issues with complete details, priority level and category.",
    icon: HiOutlineClipboardCheck,
    gradient: "from-indigo-600 to-blue-600",
    col: "lg:col-span-2",
    row: "lg:row-span-2",
  },
  {
    title: "Photo Upload",
    description:
      "Attach images for faster verification and accurate maintenance decisions.",
    icon: HiOutlineCamera,
    gradient: "from-sky-500 to-cyan-500",
  },
  {
    title: "Instant Notifications",
    description:
      "Receive real-time notifications whenever the issue status changes.",
    icon: HiOutlineBell,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Visual reports with graphs, trends and repair statistics.",
    icon: HiOutlineChartBar,
    gradient: "from-emerald-500 to-green-600",
    col: "lg:col-span-2",
  },
  {
    title: "Role Based Access",
    description:
      "Separate dashboards for users and administrators with secure permissions.",
    icon: HiOutlineShieldCheck,
    gradient: "from-pink-500 to-rose-500",
  },
  {
    title: "Live Repair Tracking",
    description:
      "Track every complaint from Pending to Resolved with complete transparency.",
    icon: HiOutlineClock,
    gradient: "from-amber-500 to-orange-500",
  },
];

const BentoFeatures = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          ref={ref}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-700">
            PLATFORM FEATURES
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
            Everything Required For Modern School Maintenance
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Designed with a premium experience that helps schools manage
            infrastructure issues faster, smarter and more transparently.
          </p>
        </motion.div>

        <div className="grid auto-rows-[240px] gap-6 lg:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className={`group relative overflow-hidden rounded-[32px] border border-white/70 bg-white/70 p-8 shadow-xl backdrop-blur-3xl ${card.col || ""} ${card.row || ""}`}
              >
                <div
                  className={`absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br ${card.gradient} opacity-10 transition-all duration-700 group-hover:scale-150`}
                />

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${card.gradient} text-white shadow-xl`}
                >
                  <Icon size={32} />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {card.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {card.description}
                </p>

                <div className="absolute bottom-0 left-0 h-1 w-0 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BentoFeatures;