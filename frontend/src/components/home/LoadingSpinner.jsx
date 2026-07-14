import { motion } from "framer-motion";

const LoadingSpinner = ({
  size = "lg",
  text = "Loading...",
  fullScreen = false,
}) => {
  const sizes = {
    sm: "h-8 w-8 border-[3px]",
    md: "h-12 w-12 border-4",
    lg: "h-16 w-16 border-4",
    xl: "h-24 w-24 border-[5px]",
  };

  const content = (
    <div className="flex flex-col items-center justify-center gap-6">
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 1,
            ease: "linear",
          }}
          className={`${sizes[size]} rounded-full border-indigo-200 border-t-indigo-600`}
        />

        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.4,
          }}
          className="absolute inset-0 m-auto h-3 w-3 rounded-full bg-indigo-600"
        />
      </div>

      <div className="text-center">
        <h3 className="text-lg font-semibold text-slate-800">
          {text}
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Please wait while we prepare everything...
        </p>
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/70 backdrop-blur-xl">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-20">
      {content}
    </div>
  );
};

export default LoadingSpinner;