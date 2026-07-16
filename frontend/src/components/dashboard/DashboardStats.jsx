import {
  HiOutlineClipboardCheck,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineUserGroup,
} from "react-icons/hi";

import DashboardCard from "./DashboardCard";

const DashboardStats = ({ stats }) => {
  const defaultStats = [
    {
      title: "Total Issues",
      value: "1,248",
      subtitle: "Reported Issues",
      change: "+12% this month",
      color: "from-indigo-600 via-blue-600 to-cyan-500",
      icon: <HiOutlineClipboardCheck size={30} />,
    },
    {
      title: "Pending",
      value: "86",
      subtitle: "Awaiting Assignment",
      change: "+5 today",
      color: "from-amber-500 to-orange-500",
      icon: <HiOutlineClock size={30} />,
    },
    {
      title: "Resolved",
      value: "1,097",
      subtitle: "Successfully Fixed",
      change: "98% Success Rate",
      color: "from-emerald-500 to-green-600",
      icon: <HiOutlineCheckCircle size={30} />,
    },
    {
      title: "Workers",
      value: "42",
      subtitle: "Active Staff",
      change: "+3 Available",
      color: "from-purple-600 to-pink-500",
      icon: <HiOutlineUserGroup size={30} />,
    },
  ];

  const dashboardStats =
    stats?.length > 0 ? stats : defaultStats;

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {dashboardStats.map((item, index) => (
        <DashboardCard
          key={index}
          title={item.title}
          value={item.value}
          subtitle={item.subtitle}
          change={item.change}
          color={item.color}
          icon={item.icon}
        />
      ))}
    </div>
  );
};

export default DashboardStats;