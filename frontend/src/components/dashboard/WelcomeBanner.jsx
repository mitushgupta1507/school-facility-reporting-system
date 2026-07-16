import { HiOutlineSparkles, HiOutlineArrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const WelcomeBanner = ({
  name = "Administrator",
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
      }}
      className="relative overflow-hidden rounded-[36px] bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 p-10 text-white shadow-[0_30px_80px_rgba(79,70,229,.35)]"
    >
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

      <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-5 py-2 text-sm font-semibold backdrop-blur-xl">
            <HiOutlineSparkles size={18} />

            Smart School Management
          </div>

          <h2 className="mt-6 text-5xl font-black leading-tight">
            Welcome back,
            <br />
            {name}
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-indigo-100">
            Monitor maintenance requests, manage
            workers, assign issues and keep your
            school infrastructure running smoothly
            from one modern dashboard.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/admin/issues"
              className="flex items-center gap-2 rounded-2xl bg-white px-7 py-4 font-semibold text-indigo-700 shadow-xl transition hover:-translate-y-1"
            >
              Manage Issues

              <HiOutlineArrowRight size={20} />
            </Link>

            <Link
              to="/report-issue"
              className="rounded-2xl border border-white/30 bg-white/10 px-7 py-4 font-semibold backdrop-blur-xl transition hover:bg-white/20"
            >
              Report New Issue
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div className="rounded-3xl bg-white/10 p-6 text-center backdrop-blur-xl">
            <h3 className="text-4xl font-black">
              98%
            </h3>

            <p className="mt-2 text-indigo-100">
              Resolution Rate
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-6 text-center backdrop-blur-xl">
            <h3 className="text-4xl font-black">
              42
            </h3>

            <p className="mt-2 text-indigo-100">
              Active Workers
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-6 text-center backdrop-blur-xl">
            <h3 className="text-4xl font-black">
              1,248
            </h3>

            <p className="mt-2 text-indigo-100">
              Total Issues
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-6 text-center backdrop-blur-xl">
            <h3 className="text-4xl font-black">
              75
            </h3>

            <p className="mt-2 text-indigo-100">
              Schools
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WelcomeBanner;