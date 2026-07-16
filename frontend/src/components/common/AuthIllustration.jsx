import { motion } from "framer-motion";
import {
  HiOutlineShieldCheck,
  HiOutlineClipboardCheck,
  HiOutlineChartBar,
  HiOutlineSparkles,
} from "react-icons/hi";

const features = [
  "Secure Authentication",
  "Infrastructure Reporting",
  "Real-Time Tracking",
  "Analytics Dashboard",
];

const AuthIllustration = () => {
  return (
    <div className="relative flex w-full items-center justify-center">
      <motion.div
        animate={{
          y: [-10, 10, -10],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="relative w-full max-w-md rounded-[34px] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-2xl"
      >
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm text-indigo-100">
              SchoolFix Portal
            </p>

            <h2 className="mt-2 text-4xl font-black text-white">
              Dashboard
            </h2>
          </div>

          <div className="rounded-2xl bg-emerald-400/20 px-4 py-2 text-sm font-bold text-emerald-200">
            Online
          </div>
        </div>

        <div className="space-y-5">
          {features.map((feature, index) => (
            <motion.div
              key={feature}
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: index * 0.15,
              }}
              className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 backdrop-blur-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-indigo-600">
                {index === 0 && <HiOutlineShieldCheck size={24} />}
                {index === 1 && <HiOutlineClipboardCheck size={24} />}
                {index === 2 && <HiOutlineChartBar size={24} />}
                {index === 3 && <HiOutlineSparkles size={24} />}
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  {feature}
                </h4>

                <p className="text-sm text-indigo-100">
                  Enabled
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
          className="mt-8 rounded-2xl bg-gradient-to-r from-white to-slate-100 p-5 text-center"
        >
          <h3 className="text-4xl font-black text-indigo-600">
            98%
          </h3>

          <p className="mt-2 font-semibold text-slate-700">
            Issue Resolution Rate
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AuthIllustration;