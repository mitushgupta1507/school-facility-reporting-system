import { motion } from "framer-motion";

const PageContainer = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-8">
        {children}
      </div>
    </motion.div>
  );
};

export default PageContainer;