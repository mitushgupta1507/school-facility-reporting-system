import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiChevronDown,
  HiChevronUp,
} from "react-icons/hi";

const faqs = [
  {
    question: "Who can report infrastructure issues?",
    answer:
      "Parents, teachers and authorized school staff can report issues related to classrooms, laboratories, libraries, playgrounds, toilets, electrical systems and other school facilities.",
  },
  {
    question: "Can I upload images while reporting an issue?",
    answer:
      "Yes. Users can attach images to provide clear visual evidence, helping administrators verify and resolve the issue more efficiently.",
  },
  {
    question: "How do I track my complaint?",
    answer:
      "Every complaint has its own status timeline. You can monitor progress from Pending to Assigned, In Progress and finally Resolved.",
  },
  {
    question: "Will I receive notifications?",
    answer:
      "Yes. The system keeps users informed with real-time notifications whenever the repair status changes.",
  },
  {
    question: "Is the platform secure?",
    answer:
      "Absolutely. Authentication and role-based access ensure that users can only access features appropriate to their role.",
  },
  {
    question: "Can administrators generate reports?",
    answer:
      "Yes. The admin dashboard includes analytics, reports and statistics for better infrastructure management.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-700">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
            Got Questions?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Everything you need to know about the School Facility Condition
            Reporting & Repair Tracking Portal.
          </p>
        </motion.div>

        <div className="space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="overflow-hidden rounded-3xl border border-white/60 bg-white/75 shadow-xl backdrop-blur-3xl"
              >
                <button
                  onClick={() =>
                    setOpenIndex(isOpen ? -1 : index)
                  }
                  className="flex w-full items-center justify-between px-8 py-6 text-left"
                >
                  <span className="text-xl font-bold text-slate-900">
                    {faq.question}
                  </span>

                  {isOpen ? (
                    <HiChevronUp
                      size={26}
                      className="text-indigo-600"
                    />
                  ) : (
                    <HiChevronDown
                      size={26}
                      className="text-slate-500"
                    />
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.35,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8 leading-8 text-slate-600">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;