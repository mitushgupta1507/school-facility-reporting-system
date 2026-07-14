import { motion } from "framer-motion";

const GlassCard = ({
  children,
  className = "",
  hover = true,
  padding = "p-8",
  blur = "backdrop-blur-3xl",
}) => {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -8,
              scale: 1.02,
            }
          : {}
      }
      transition={{
        duration: 0.3,
      }}
      className={`
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-white/60
        bg-white/70
        ${blur}
        ${padding}
        shadow-[0_20px_60px_rgba(15,23,42,0.08)]
        ${className}
      `}
    >
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br from-indigo-500/10 to-cyan-400/10 blur-3xl" />

      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;