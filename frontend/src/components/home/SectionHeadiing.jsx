import { motion } from "framer-motion";

const SectionHeading = ({
  badge,
  title,
  description,
  center = true,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}
    >
      {badge && (
        <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold tracking-wide text-indigo-700">
          {badge}
        </span>
      )}

      <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 md:text-5xl lg:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mt-6 text-lg leading-8 text-slate-600">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;