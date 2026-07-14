import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiOutlineClipboardCheck,
  HiOutlineSparkles,
} from "react-icons/hi";

const CTA = () => {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl"></div>

        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[40px] border border-white/60 bg-gradient-to-br from-indigo-700 via-blue-700 to-cyan-600 px-8 py-16 shadow-[0_35px_80px_rgba(79,70,229,.35)] md:px-16"
        >
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

          <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl"></div>

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 backdrop-blur-xl">
              <HiOutlineSparkles
                className="text-white"
                size={42}
              />
            </div>

            <h2 className="max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl">
              Ready To Make School Maintenance
              <span className="block">
                Smarter & More Transparent?
              </span>
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-indigo-100">
              Join a modern digital ecosystem where parents, teachers and school
              administrators collaborate to report, monitor and resolve
              infrastructure issues faster than ever before.
            </p>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
              <button className="group flex items-center gap-3 rounded-2xl bg-white px-8 py-4 text-lg font-bold text-indigo-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <HiOutlineClipboardCheck size={24} />

                Report Issue

                <HiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button className="rounded-2xl border border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20">
                Explore Dashboard
              </button>
            </div>

            <div className="mt-16 grid w-full max-w-5xl gap-6 md:grid-cols-3">
              {[
                {
                  number: "250+",
                  title: "Schools Connected",
                },
                {
                  number: "18K+",
                  title: "Active Users",
                },
                {
                  number: "98%",
                  title: "Resolution Rate",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    y: -6,
                    scale: 1.03,
                  }}
                  className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl"
                >
                  <h3 className="text-5xl font-black text-white">
                    {item.number}
                  </h3>

                  <p className="mt-3 text-lg font-medium text-indigo-100">
                    {item.title}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;