import { motion } from "framer-motion";
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
  AccordionItemPanel,
} from "react-accessible-accordion";

import "react-accessible-accordion/dist/fancy-example.css";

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
  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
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

        <Accordion allowZeroExpanded preExpanded={[0]}>
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: .45,
                delay: index * .08,
              }}
              viewport={{ once: true }}
            >
              <AccordionItem
                uuid={index}
                className="mb-5 overflow-hidden rounded-3xl border border-white/60 bg-white/75 shadow-xl backdrop-blur-3xl"
              >
                <AccordionItemHeading>
                  <AccordionItemButton className="cursor-pointer px-8 py-6 text-left text-xl font-bold text-slate-900 transition hover:bg-slate-50">
                    {faq.question}
                  </AccordionItemButton>
                </AccordionItemHeading>

                <AccordionItemPanel>
                  <div className="px-8 pb-8 leading-8 text-slate-600">
                    {faq.answer}
                  </div>
                </AccordionItemPanel>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;