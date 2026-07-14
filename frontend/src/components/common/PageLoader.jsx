import { motion } from "framer-motion";

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* Background Glow */}
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-400/20 blur-3xl" />

      {/* Loader */}
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 1.3,
            ease: "linear",
          }}
          className="relative flex h-24 w-24 items-center justify-center rounded-full border-[6px] border-indigo-100 border-t-indigo-600"
        >
          <motion.div
            animate={{
              scale: [1, 1.25, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.4,
            }}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-xl font-black text-white shadow-xl"
          >
            S
          </motion.div>
        </motion.div>

        <motion.h2
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mt-10 text-3xl font-black text-slate-900"
        >
          SchoolFix
        </motion.h2>

        <motion.p
          animate={{
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="mt-3 text-lg font-medium text-slate-500"
        >
          Loading Premium Experience...
        </motion.p>

        <div className="mt-10 h-2 w-64 overflow-hidden rounded-full bg-slate-200">
          <motion.div
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "easeInOut",
            }}
            className="h-full w-24 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500"
          />
        </div>
      </div>
    </div>
  );
};

export default PageLoader;