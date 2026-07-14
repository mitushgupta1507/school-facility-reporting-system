import { motion } from "framer-motion";
import { HiChevronRight } from "react-icons/hi";

const PageHeader = ({
  title,
  subtitle,
  breadcrumbs = [],
  action = null,
}) => {
  return (
    <section className="relative overflow-hidden rounded-[36px] border border-white/60 bg-white/70 p-8 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl md:p-10">
      <div className="absolute -left-16 -top-16 h-52 w-52 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="absolute -right-16 -bottom-16 h-60 w-60 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          {breadcrumbs.length > 0 && (
            <motion.div
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              className="mb-4 flex flex-wrap items-center gap-2 text-sm"
            >
              {breadcrumbs.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2"
                >
                  <span
                    className={`${
                      index === breadcrumbs.length - 1
                        ? "font-semibold text-indigo-600"
                        : "text-slate-500"
                    }`}
                  >
                    {item}
                  </span>

                  {index !== breadcrumbs.length - 1 && (
                    <HiChevronRight className="text-slate-400" />
                  )}
                </div>
              ))}
            </motion.div>
          )}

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
              duration: 0.4,
            }}
            className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl"
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.1,
              }}
              className="mt-5 max-w-3xl text-lg leading-8 text-slate-600"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {action && (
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
              delay: 0.2,
            }}
            className="flex shrink-0 items-center"
          >
            {action}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default PageHeader;