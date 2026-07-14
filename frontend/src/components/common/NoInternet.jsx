import { motion } from "framer-motion";
import { HiOutlineWifi, HiRefresh } from "react-icons/hi";

const NoInternet = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-6">
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
          y: 30,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
        }}
        className="w-full max-w-lg overflow-hidden rounded-[34px] border border-white/60 bg-white/80 p-10 text-center shadow-[0_25px_70px_rgba(15,23,42,0.10)] backdrop-blur-3xl"
      >
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-2xl shadow-red-500/30">
          <HiOutlineWifi size={46} />
        </div>

        <h2 className="mt-8 text-3xl font-black text-slate-900">
          No Internet Connection
        </h2>

        <p className="mt-5 text-lg leading-8 text-slate-500">
          It looks like you're offline. Please check your internet connection
          and try again.
        </p>

        <motion.button
          whileHover={{
            y: -3,
            scale: 1.03,
          }}
          whileTap={{
            scale: 0.97,
          }}
          onClick={() => window.location.reload()}
          className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white shadow-xl shadow-indigo-500/30"
        >
          <HiRefresh size={22} />
          Retry
        </motion.button>
      </motion.div>
    </div>
  );
};

export default NoInternet;