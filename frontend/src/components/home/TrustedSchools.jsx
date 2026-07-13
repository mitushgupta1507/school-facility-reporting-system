import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  HiOutlineOfficeBuilding,
  HiOutlineAcademicCap,
  HiOutlineUserGroup,
  HiOutlineCheckCircle,
} from "react-icons/hi";

const stats = [
  {
    icon: <HiOutlineOfficeBuilding size={30} />,
    number: 250,
    suffix: "+",
    title: "Schools Connected",
    color: "from-indigo-500 to-indigo-700",
  },
  {
    icon: <HiOutlineAcademicCap size={30} />,
    number: 1500,
    suffix: "+",
    title: "Teachers Registered",
    color: "from-blue-500 to-cyan-600",
  },
  {
    icon: <HiOutlineUserGroup size={30} />,
    number: 12000,
    suffix: "+",
    title: "Parents Connected",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: <HiOutlineCheckCircle size={30} />,
    number: 98,
    suffix: "%",
    title: "Issues Resolved",
    color: "from-emerald-500 to-green-600",
  },
];

const TrustedSchools = () => {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-700">
            TRUSTED PLATFORM
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
            Trusted By Schools Across India
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Empowering educational institutions with a transparent and modern
            infrastructure reporting platform that keeps everyone informed.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
                scale: 1.03,
              }}
              className="group relative overflow-hidden rounded-[32px] border border-white/60 bg-white/70 p-8 shadow-xl backdrop-blur-3xl"
            >
              <div
                className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${item.color} opacity-10 transition-all duration-500 group-hover:scale-150`}
              />

              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} text-white shadow-lg`}
              >
                {item.icon}
              </div>

              <h3 className="mt-8 text-5xl font-black text-slate-900">
                <CountUp
                  end={item.number}
                  duration={2.5}
                  enableScrollSpy
                  scrollSpyOnce
                />
                {item.suffix}
              </h3>

              <p className="mt-4 text-lg font-semibold text-slate-700">
                {item.title}
              </p>

              <div className="mt-8 h-1 overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{
                    duration: 1.8,
                    delay: index * 0.2,
                  }}
                  viewport={{ once: true }}
                  className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedSchools;