import { motion } from "framer-motion";
import { HiOutlineInbox } from "react-icons/hi";

const EmptyState = ({
  title = "No Data Found",
  description = "There is nothing to display at the moment.",
  buttonText,
  onButtonClick,
  icon,
}) => {
  const Icon = icon || HiOutlineInbox;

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
      className="flex flex-col items-center justify-center rounded-[32px] border border-slate-200 bg-white/80 px-8 py-20 text-center shadow-xl backdrop-blur-3xl"
    >
      <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-2xl shadow-indigo-500/30">
        <Icon size={48} />
      </div>

      <h2 className="mt-8 text-3xl font-black text-slate-900">
        {title}
      </h2>

      <p className="mt-5 max-w-xl text-lg leading-8 text-slate-500">
        {description}
      </p>

      {buttonText && (
        <motion.button
          whileHover={{
            scale: 1.03,
            y: -3,
          }}
          whileTap={{
            scale: 0.97,
          }}
          onClick={onButtonClick}
          className="mt-10 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white shadow-xl shadow-indigo-500/30 transition-all duration-300"
        >
          {buttonText}
        </motion.button>
      )}
    </motion.div>
  );
};

export default EmptyState;