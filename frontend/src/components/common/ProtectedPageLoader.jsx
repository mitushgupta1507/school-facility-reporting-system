import { motion } from "framer-motion";
import {
  HiOutlineShieldCheck,
  HiOutlineLockClosed,
} from "react-icons/hi";

const ProtectedPageLoader = ({
  title = "Verifying Access...",
  subtitle = "Please wait while we securely authenticate your account.",
}) => {
  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-50">
      {/* Background Glow */}
      <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-400/20 blur-3xl" />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.45,
        }}
        className="relative w-full max-w-md overflow-hidden rounded-[36px] border border-white/60 bg-white/80 p-10 text-center shadow-[0_35px_80px_rgba(15,23,42,.12)] backdrop-blur-3xl"
      >
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl" />

        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 2.5,
            ease: "linear",
          }}
          className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-[5px] border-indigo-100 border-t-indigo-600"
        >
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.4,
            }}
            className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-xl shadow-indigo-500/30"
          >
            <HiOutlineShieldCheck size={34} />
          </motion.div>
        </motion.div>

        <h2 className="mt-10 text-3xl font-black text-slate-900">
          {title}
        </h2>

        <p className="mt-4 leading-7 text-slate-500">
          {subtitle}
        </p>

        <div className="mt-10 overflow-hidden rounded-full bg-slate-200">
          <motion.div
            initial={{
              width: "0%",
            }}
            animate={{
              width: ["0%", "100%", "0%"],
            }}
            transition={{
              repeat: Infinity,
              duration: 2.2,
            }}
            className="h-2 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500"
          />
        </div>

        <motion.div
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="mt-8 flex items-center justify-center gap-3 text-indigo-600"
        >
          <HiOutlineLockClosed size={22} />

          <span className="font-semibold">
            Secure Authentication
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProtectedPageLoader;