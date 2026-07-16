import { motion } from "framer-motion";
import { HiUser } from "react-icons/hi";

const Avatar = ({
  src,
  name = "",
  size = "md",
  online = false,
  className = "",
}) => {
  const sizes = {
    xs: "h-10 w-10 text-base",
    sm: "h-12 w-12 text-lg",
    md: "h-16 w-16 text-xl",
    lg: "h-20 w-20 text-2xl",
    xl: "h-28 w-28 text-4xl",
  };

  const onlineDot = {
    xs: "h-2.5 w-2.5",
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
    xl: "h-6 w-6",
  };

  const initials = name
    ? name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "";

  return (
    <motion.div
      whileHover={{
        scale: 1.06,
      }}
      className={`relative inline-block ${className}`}
    >
      <div
        className={`
          ${sizes[size]}
          overflow-hidden
          rounded-full
          border-4
          border-white
          bg-gradient-to-br
          from-indigo-600
          via-blue-600
          to-cyan-500
          shadow-[0_15px_40px_rgba(79,70,229,.30)]
        `}
      >
        {src ? (
          <img
            src={src}
            alt={name || "Avatar"}
            className="h-full w-full object-cover"
          />
        ) : initials ? (
          <div className="flex h-full w-full items-center justify-center font-black text-white">
            {initials}
          </div>
        ) : (
          <div className="flex h-full w-full items-center justify-center text-white">
            <HiUser />
          </div>
        )}
      </div>

      {online && (
        <span
          className={`
            absolute
            bottom-1
            right-1
            ${onlineDot[size]}
            rounded-full
            border-2
            border-white
            bg-emerald-500
            shadow-lg
          `}
        />
      )}
    </motion.div>
  );
};

export default Avatar;