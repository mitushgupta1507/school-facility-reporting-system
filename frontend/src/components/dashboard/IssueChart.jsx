import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const defaultData = [
  {
    name: "Resolved",
    value: 1097,
    color: "#10B981",
  },
  {
    name: "In Progress",
    value: 65,
    color: "#F59E0B",
  },
  {
    name: "Pending",
    value: 86,
    color: "#EF4444",
  },
];

const IssueChart = ({
  data = defaultData,
}) => {
  return (
    <div className="rounded-[32px] border border-white/60 bg-white/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl">
      <div className="mb-8">
        <h2 className="text-2xl font-black text-slate-900">
          Issue Distribution
        </h2>

        <p className="mt-2 text-slate-500">
          Overview of maintenance issue status.
        </p>
      </div>

      <div className="h-[340px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <PieChart>
            <Pie
              data={data}
              innerRadius={75}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.color}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend
              verticalAlign="bottom"
              height={36}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default IssueChart;