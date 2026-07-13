import { motion } from "framer-motion";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

import {
  HiOutlineClipboardCheck,
  HiOutlinePhotograph,
  HiOutlineClock,
  HiOutlineCog,
  HiOutlineCheckCircle,
} from "react-icons/hi";

const steps = [
  {
    title: "Report Issue",
    description:
      "Parents and teachers submit infrastructure issues with detailed descriptions and priority levels.",
    icon: <HiOutlineClipboardCheck />,
    color: "#4f46e5",
  },
  {
    title: "Upload Evidence",
    description:
      "Attach clear photos to help administrators verify and understand the reported issue faster.",
    icon: <HiOutlinePhotograph />,
    color: "#2563eb",
  },
  {
    title: "Admin Review",
    description:
      "School management reviews the complaint, validates the information and assigns maintenance staff.",
    icon: <HiOutlineCog />,
    color: "#7c3aed",
  },
  {
    title: "Track Progress",
    description:
      "Users receive live updates as the issue moves through Pending, Assigned and In Progress stages.",
    icon: <HiOutlineClock />,
    color: "#0891b2",
  },
  {
    title: "Issue Resolved",
    description:
      "Maintenance is completed and the issue is marked as resolved with complete transparency.",
    icon: <HiOutlineCheckCircle />,
    color: "#10b981",
  },
];

const WorkingProcess = () => {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl"></div>

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-700">
            HOW IT WORKS
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
            From Reporting To Resolution
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Our intelligent workflow ensures that every reported issue is
            monitored, assigned and resolved efficiently while keeping users
            informed throughout the entire process.
          </p>
        </motion.div>

        <VerticalTimeline
          lineColor="#c7d2fe"
          animate={true}
        >
          {steps.map((step, index) => (
            <VerticalTimelineElement
              key={index}
              contentStyle={{
                background: "rgba(255,255,255,0.75)",
                color: "#0f172a",
                borderRadius: "24px",
                border: "1px solid rgba(255,255,255,0.6)",
                backdropFilter: "blur(24px)",
                boxShadow: "0 20px 45px rgba(15,23,42,.08)",
              }}
              contentArrowStyle={{
                borderRight: "8px solid rgba(255,255,255,.8)",
              }}
              iconStyle={{
                background: step.color,
                color: "#fff",
                boxShadow: `0 10px 25px ${step.color}55`,
              }}
              icon={step.icon}
            >
              <h3 className="text-2xl font-bold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {step.description}
              </p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </section>
  );
};

export default WorkingProcess;