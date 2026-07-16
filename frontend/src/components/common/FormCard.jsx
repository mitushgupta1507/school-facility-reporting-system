import { motion } from "framer-motion";

const FormCard = ({
  title,
  subtitle,
  children,
  className = "",
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
      className={`relative rounded-[36px] border border-white/60 bg-white/80 p-8 shadow-[0_25px_70px_rgba(15,23,42,.08)] backdrop-blur-3xl md:p-10 ${className}`}
    >
      <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative z-10">
        {(title || subtitle) && (
          <div className="mb-8">
            {title && (
              <h2 className="text-3xl font-black text-slate-900">
                {title}
              </h2>
            )}

            {subtitle && (
              <p className="mt-3 text-slate-500 leading-7">
                {subtitle}
              </p>
            )}
          </div>
        )}

        <div className="space-y-6">
          {children}
        </div>
      </div>
    </motion.div>
  );
};

export default FormCard;