import { useState } from "react";
import {
  HiOutlinePlus,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineMail,
  HiOutlineAcademicCap,
  HiOutlineSearch,
} from "react-icons/hi";

import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import AnimatedSelect from "../../components/common/AnimatedSelect";
import DataTable from "../../components/common/DataTable";
import Avatar from "../../components/common/Avatar";
import PrimaryButton from "../../components/common/PrimaryButton";
import StatusBadge from "../../components/common/StatusBadge";

const users = [
  {
    id: "USR-101",
    name: "Rohit Sharma",
    email: "rohit@gmail.com",
    role: "Parent",
    school: "ABC Public School",
    status: "Resolved",
  },
  {
    id: "USR-102",
    name: "Priya Verma",
    email: "priya@gmail.com",
    role: "Teacher",
    school: "ABC Public School",
    status: "Assigned",
  },
  {
    id: "USR-103",
    name: "Amit Singh",
    email: "amit@gmail.com",
    role: "Parent",
    school: "XYZ School",
    status: "Pending",
  },
  {
    id: "USR-104",
    name: "Neha Kapoor",
    email: "neha@gmail.com",
    role: "Teacher",
    school: "Modern School",
    status: "In Progress",
  },
];

const columns = [
  {
    header: "User",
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
    header: "Email",
    accessor: "email",
    render: (row) => (
      <div className="flex items-center gap-2">
        <HiOutlineMail className="text-indigo-600" />
        {row.email}
      </div>
    ),
  },
  {
    header: "Role",
    accessor: "role",
  },
  {
    header: "School",
    accessor: "school",
    render: (row) => (
      <div className="flex items-center gap-2">
        <HiOutlineAcademicCap className="text-indigo-600" />
        {row.school}
      </div>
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

const ManageUsers = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-cyan-50/30 px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <PageHeader
          title="Manage Users"
          subtitle="Manage parents and teachers registered on the platform."
          action={
            <PrimaryButton
              icon={<HiOutlinePlus size={20} />}
            >
              Add User
            </PrimaryButton>
          }
        />

        <div className="grid gap-5 rounded-[30px] border border-white/60 bg-white/80 p-6 shadow-xl backdrop-blur-3xl md:grid-cols-3">
          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
            placeholder="Search users..."
          />

          <AnimatedSelect
            label="Role"
            options={[
              {
                value: "",
                label: "All Roles",
              },
              {
                value: "Parent",
                label: "Parent",
              },
              {
                value: "Teacher",
                label: "Teacher",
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
          data={users}
          emptyMessage="No users found."
        />
      </div>
    </div>
  );
};

export default ManageUsers;