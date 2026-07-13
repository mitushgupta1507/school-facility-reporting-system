import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  HiOutlineShieldCheck,
  HiOutlineLightningBolt,
  HiOutlineChartSquareBar,
  HiOutlineClock,
  HiOutlineUserGroup,
  HiOutlineBadgeCheck,
} from "react-icons/hi";

const cards = [
  {
    icon: HiOutlineShieldCheck,
    title: "Highly Secure",
    description:
      "Role-based authentication and protected access keep every report safe and accessible only to authorized users.",
    gradient: "from-indigo-600 to-blue-600",
  },
  {
    icon: HiOutlineLightningBolt,
    title: "Lightning Fast",
    description:
      "Report school infrastructure issues within seconds using a modern and intuitive interface.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: HiOutlineChartSquareBar,
    title: "Powerful Analytics",
    description:
      "Gain valuable insights with interactive dashboards and comprehensive statistics.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: HiOutlineClock,
    title: "Real-Time Tracking",
    description:
      "Monitor the repair journey from Pending to Resolved with live status updates.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: HiOutlineUserGroup,
    title: "Collaboration",
    description:
      "Parents, teachers and administrators collaborate seamlessly on one unified platform.",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    icon: HiOutlineBadgeCheck,
    title: "Transparent Process",
    description:
      "Every maintenance activity is tracked to ensure accountability and complete transparency.",
    gradient: "from-pink-500 to-rose-500",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-700">
            WHY CHOOSE US
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
            A Premium Digital Experience
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Designed with cutting-edge technologies and modern UI principles to
            deliver the best infrastructure management experience for schools.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <Tilt
                key={index}
                glareEnable
                glareMaxOpacity={0.15}
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                scale={1.02}
                transitionSpeed={2000}
                className="rounded-[30px]"
              >
                <motion.div
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-[30px] border border-white/60 bg-white/75 p-8 shadow-xl backdrop-blur-3xl"
                >
                  <div
                    className={`absolute -right-16 -top-16 h-52 w-52 rounded-full bg-gradient-to-br ${card.gradient} opacity-10 transition-all duration-700 group-hover:scale-150`}
                  />

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${card.gradient} text-white shadow-xl`}
                  >
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-8 text-2xl font-bold text-slate-900">
                    {card.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {card.description}
                  </p>

                  <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${card.gradient}`}
                    />
                  </div>
                </motion.div>
              </Tilt>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;