import { motion } from "framer-motion";
import {
  HiExclamationCircle,
  HiRefresh,
} from "react-icons/hi";

const ErrorState = ({
  title = "Something went wrong",
  description = "An unexpected error occurred. Please try again.",
  buttonText = "Try Again",
  onRetry = () => window.location.reload(),
}) => {
  return (
    <div className="flex min-h-[500px] items-center justify-center px-6 py-16">
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.45,
        }}
        className="w-full max-w-xl overflow-hidden rounded-[34px] border border-white/60 bg-white/80 p-10 text-center shadow-[0_25px_70px_rgba(15,23,42,.10)] backdrop-blur-3xl"
      >
        <motion.div
          animate={{
            rotate: [-5, 5, -5],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-xl shadow-red-500/30"
        >
          <HiExclamationCircle size={50} />
        </motion.div>

        <h2 className="mt-8 text-3xl font-black text-slate-900">
          {title}
        </h2>

        <p className="mt-5 text-lg leading-8 text-slate-500">
          {description}
        </p>

        <motion.button
          whileHover={{
            scale: 1.03,
            y: -3,
          }}
          whileTap={{
            scale: 0.97,
          }}
          onClick={onRetry}
          className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white shadow-xl shadow-indigo-500/30 transition-all duration-300"
        >
          <HiRefresh size={22} />
          {buttonText}
        </motion.button>
      </motion.div>
    </div>
  );
};

export default ErrorState;