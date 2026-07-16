import { motion } from "framer-motion";

const ProgressBar = ({
  value = 0,
  max = 100,
  height = "h-3",
  color = "from-indigo-600 via-blue-600 to-cyan-500",
  showPercentage = true,
  label,
  className = "",
}) => {
  const percentage = Math.min(
    Math.max((value / max) * 100, 0),
    100
  );

  return (
    <div className={`w-full ${className}`}>
      {(label || showPercentage) && (
        <div className="mb-3 flex items-center justify-between">
          {label && (
            <span className="text-sm font-semibold text-slate-700">
              {label}
            </span>
          )}

          {showPercentage && (
            <span className="text-sm font-bold text-indigo-600">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}

      <div
        className={`relative overflow-hidden rounded-full bg-slate-200 ${height}`}
      >
        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width: `${percentage}%`,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className={`relative h-full rounded-full bg-gradient-to-r ${color}`}
        >
          <motion.div
            animate={{
              x: ["-100%", "200%"],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "linear",
            }}
            className="absolute inset-y-0 w-16 bg-white/30 blur-sm"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default ProgressBar;