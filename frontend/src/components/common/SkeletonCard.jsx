import { motion } from "framer-motion";

const SkeletonCard = ({
  lines = 3,
  showAvatar = true,
  className = "",
}) => {
  return (
    <div
      className={`overflow-hidden rounded-[30px] border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur-3xl ${className}`}
    >
      <div className="animate-pulse">
        {showAvatar && (
          <div className="mb-6 flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-slate-200" />

            <div className="flex-1">
              <div className="h-4 w-36 rounded bg-slate-200" />

              <div className="mt-3 h-3 w-24 rounded bg-slate-200" />
            </div>
          </div>
        )}

        <div className="mb-6 h-52 rounded-3xl bg-slate-200" />

        {Array.from({ length: lines }).map((_, index) => (
          <motion.div
            key={index}
            animate={{
              opacity: [0.45, 1, 0.45],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.4,
              delay: index * 0.15,
            }}
            className={`mb-3 h-4 rounded bg-slate-200 ${
              index === lines - 1 ? "w-2/3" : "w-full"
            }`}
          />
        ))}

        <div className="mt-8 flex gap-3">
          <div className="h-11 w-28 rounded-xl bg-slate-200" />

          <div className="h-11 w-24 rounded-xl bg-slate-200" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;