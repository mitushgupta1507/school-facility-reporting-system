import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineHome,
  HiOutlineArrowLeft,
  HiOutlineExclamationCircle,
} from "react-icons/hi";

const NotFound = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-cyan-50 px-6">
      {/* Background Effects */}
      <div className="absolute -left-32 -top-32 h-[450px] w-[450px] rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="absolute -right-32 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-400/20 blur-3xl" />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
          y: 40,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
        }}
        className="relative w-full max-w-3xl overflow-hidden rounded-[40px] border border-white/60 bg-white/80 p-10 text-center shadow-[0_35px_90px_rgba(15,23,42,.10)] backdrop-blur-3xl md:p-16"
      >
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

        <motion.div
          animate={{
            rotate: [-5, 5, -5],
            scale: [1, 1.05, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
          className="relative z-10 mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-2xl shadow-indigo-500/30"
        >
          <HiOutlineExclamationCircle size={70} />
        </motion.div>

        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
          }}
          className="mt-10 text-8xl font-black tracking-tight text-slate-900 md:text-9xl"
        >
          404
        </motion.h1>

        <h2 className="mt-6 text-4xl font-black text-slate-900">
          Page Not Found
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          The page you're looking for doesn't exist, may have been moved,
          or the URL might be incorrect.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white shadow-xl shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <HiOutlineHome size={22} />
            Go To Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-8 py-4 font-semibold text-slate-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:text-indigo-600"
          >
            <HiOutlineArrowLeft size={22} />
            Go Back
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;