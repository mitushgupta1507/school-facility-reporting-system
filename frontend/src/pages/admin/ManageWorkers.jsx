import { useState } from "react";
import {
  HiOutlinePlus,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineSearch,
  HiOutlineBadgeCheck,
} from "react-icons/hi";

import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import AnimatedSelect from "../../components/common/AnimatedSelect";
import DataTable from "../../components/common/DataTable";
import PrimaryButton from "../../components/common/PrimaryButton";
import Avatar from "../../components/common/Avatar";
import StatusBadge from "../../components/common/StatusBadge";

const workers = [
  {
    id: "WRK-101",
    name: "Rahul Sharma",
    role: "Electrician",
    experience: "6 Years",
    status: "Assigned",
    phone: "+91 9876543210",
  },
  {
    id: "WRK-102",
    name: "Amit Singh",
    role: "Carpenter",
    experience: "8 Years",
    status: "Resolved",
    phone: "+91 9123456789",
  },
  {
    id: "WRK-103",
    name: "Priya Verma",
    role: "Plumber",
    experience: "5 Years",
    status: "Pending",
    phone: "+91 9988776655",
  },
  {
    id: "WRK-104",
    name: "Neha Kapoor",
    role: "Painter",
    experience: "4 Years",
    status: "In Progress",
    phone: "+91 9898989898",
  },
];

const columns = [
  {
    header: "Worker",
    accessor: "name",
    render: (row) => (
      <div className="flex items-center gap-4">
        <Avatar
          name={row.name}
          size="sm"
          online
        />

        <div>
          <h3 className="font-bold text-slate-800">
            {row.name}
          </h3>

          <p className="text-sm text-slate-500">
            {row.id}
          </p>
        </div>
      </div>
    ),
  },
  {
    header: "Role",
    accessor: "role",
  },
  {
    header: "Experience",
    accessor: "experience",
  },
  {
    header: "Phone",
    accessor: "phone",
  },
  {
    header: "Status",
    accessor: "status",
    render: (row) => (
      <StatusBadge status={row.status} />
    ),
  },
  {
    header: "Verified",
    accessor: "verified",
    render: () => (
      <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-2 text-emerald-700">
        <HiOutlineBadgeCheck />
        Verified
      </div>
    ),
  },
  {
    header: "Actions",
    accessor: "actions",
    render: () => (
      <div className="flex gap-3">
        <button className="rounded-xl bg-indigo-100 p-3 text-indigo-600 transition hover:bg-indigo-600 hover:text-white">
          <HiOutlinePencil size={18} />
        </button>

        <button className="rounded-xl bg-red-100 p-3 text-red-600 transition hover:bg-red-600 hover:text-white">
          <HiOutlineTrash size={18} />
        </button>
      </div>
    ),
  },
];

const ManageWorkers = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-cyan-50/30 px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <PageHeader
          title="Manage Workers"
          subtitle="Add, edit and manage maintenance workers across the school."
          action={
            <PrimaryButton
              icon={<HiOutlinePlus size={20} />}
            >
              Add Worker
            </PrimaryButton>
          }
        />

        <div className="grid gap-5 rounded-[30px] border border-white/60 bg-white/80 p-6 shadow-xl backdrop-blur-3xl md:grid-cols-3">
          <SearchBar
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            onClear={() => setSearch("")}
            placeholder="Search worker..."
          />

          <AnimatedSelect
            label="Role"
            options={[
              {
                value: "",
                label: "All Roles",
              },
              {
                value: "Electrician",
                label: "Electrician",
              },
              {
                value: "Carpenter",
                label: "Carpenter",
              },
              {
                value: "Plumber",
                label: "Plumber",
              },
              {
                value: "Painter",
                label: "Painter",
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
          data={workers}
          emptyMessage="No workers found."
        />
      </div>
    </div>
  );
};

export default ManageWorkers;