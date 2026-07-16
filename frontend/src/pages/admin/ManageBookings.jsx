import { useState } from "react";
import {
  HiOutlineSearch,
  HiOutlineEye,
  HiOutlineCheckCircle,
  HiOutlineTrash,
  HiOutlineClipboardCheck,
} from "react-icons/hi";

import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import AnimatedSelect from "../../components/common/AnimatedSelect";
import DataTable from "../../components/common/DataTable";
import PriorityBadge from "../../components/common/PriorityBadge";
import StatusBadge from "../../components/common/StatusBadge";
import PrimaryButton from "../../components/common/PrimaryButton";

const bookings = [
  {
    id: "ISS-1001",
    title: "Broken Classroom Bench",
    category: "Furniture",
    reportedBy: "Rahul Sharma",
    priority: "Medium",
    status: "Assigned",
    date: "12 Jul 2026",
  },
  {
    id: "ISS-1002",
    title: "Water Leakage",
    category: "Plumbing",
    reportedBy: "Priya Verma",
    priority: "High",
    status: "Pending",
    date: "11 Jul 2026",
  },
  {
    id: "ISS-1003",
    title: "Electrical Fault",
    category: "Electrical",
    reportedBy: "Amit Singh",
    priority: "High",
    status: "In Progress",
    date: "09 Jul 2026",
  },
  {
    id: "ISS-1004",
    title: "Window Glass Broken",
    category: "Infrastructure",
    reportedBy: "Neha Kapoor",
    priority: "Low",
    status: "Resolved",
    date: "07 Jul 2026",
  },
];

const columns = [
  {
    header: "Issue ID",
    accessor: "id",
  },
  {
    header: "Issue",
    accessor: "title",
  },
  {
    header: "Category",
    accessor: "category",
  },
  {
    header: "Reported By",
    accessor: "reportedBy",
  },
  {
    header: "Priority",
    accessor: "priority",
    render: (row) => (
      <PriorityBadge priority={row.priority} />
    ),
  },
  {
    header: "Status",
    accessor: "status",
    render: (row) => (
      <StatusBadge status={row.status} />
    ),
  },
  {
    header: "Date",
    accessor: "date",
  },
  {
    header: "Actions",
    accessor: "actions",
    render: () => (
      <div className="flex gap-2">
        <button className="rounded-xl bg-indigo-100 p-3 text-indigo-600 transition hover:bg-indigo-600 hover:text-white">
          <HiOutlineEye size={18} />
        </button>

        <button className="rounded-xl bg-emerald-100 p-3 text-emerald-600 transition hover:bg-emerald-600 hover:text-white">
          <HiOutlineCheckCircle size={18} />
        </button>

        <button className="rounded-xl bg-red-100 p-3 text-red-600 transition hover:bg-red-600 hover:text-white">
          <HiOutlineTrash size={18} />
        </button>
      </div>
    ),
  },
];

const ManageBookings = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-cyan-50/30 px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <PageHeader
          title="Manage Maintenance Requests"
          subtitle="View, assign and manage all maintenance reports submitted by users."
          action={
            <PrimaryButton
              icon={<HiOutlineClipboardCheck size={20} />}
            >
              Generate Report
            </PrimaryButton>
          }
        />

        <div className="grid gap-5 rounded-[30px] border border-white/60 bg-white/80 p-6 shadow-xl backdrop-blur-3xl lg:grid-cols-4">
          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
            placeholder="Search issue..."
          />

          <AnimatedSelect
            label="Category"
            options={[
              {
                value: "",
                label: "All Categories",
              },
              {
                value: "Furniture",
                label: "Furniture",
              },
              {
                value: "Electrical",
                label: "Electrical",
              },
              {
                value: "Plumbing",
                label: "Plumbing",
              },
              {
                value: "Infrastructure",
                label: "Infrastructure",
              },
            ]}
          />

          <AnimatedSelect
            label="Priority"
            options={[
              {
                value: "",
                label: "All Priorities",
              },
              {
                value: "High",
                label: "High",
              },
              {
                value: "Medium",
                label: "Medium",
              },
              {
                value: "Low",
                label: "Low",
              },
            ]}
          />

          <AnimatedSelect
            label="Status"
            options={[
              {
                value: "",
                label: "All Status",
              },
              {
                value: "Pending",
                label: "Pending",
              },
              {
                value: "Assigned",
                label: "Assigned",
              },
              {
                value: "In Progress",
                label: "In Progress",
              },
              {
                value: "Resolved",
                label: "Resolved",
              },
            ]}
          />
        </div>

        <DataTable
          columns={columns}
          data={bookings}
          emptyMessage="No maintenance requests found."
        />
      </div>
    </div>
  );
};

export default ManageBookings;