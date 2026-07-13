import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";
import {
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineLightningBolt,
  HiOutlineClipboardCheck,
  HiOutlineClock,
  HiOutlineChartBar,
} from "react-icons/hi";

const items = [
  {
    icon: HiOutlineShieldCheck,
    title: "100% Secure",
  },
  {
    icon: HiOutlineClipboardCheck,
    title: "Real-Time Tracking",
  },
  {
    icon: HiOutlineChartBar,
    title: "Powerful Analytics",
  },
  {
    icon: HiOutlineClock,
    title: "Instant Updates",
  },
  {
    icon: HiOutlineLightningBolt,
    title: "Fast Reporting",
  },
  {
    icon: HiOutlineSparkles,
    title: "Premium Experience",
  },
];

const TrustedStats = () => {
  return (
    <section className="relative py-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[34px] border border-white/60 bg-white/70 shadow-2xl backdrop-blur-3xl"
        >
          <Marquee
            speed={45}
            gradient={false}
            pauseOnHover
          >
            {items.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="mx-5 flex min-w-[280px] items-center gap-4 py-7"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-500/30">
                    <Icon size={28} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-500">
                      Smart Infrastructure Management
                    </p>
                  </div>
                </div>
              );
            })}
          </Marquee>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedStats;