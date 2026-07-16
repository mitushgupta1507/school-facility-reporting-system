import {
  HiOutlineEye,
  HiOutlineSearch,
  HiOutlineClipboardCheck,
} from "react-icons/hi";

import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import AnimatedSelect from "../../components/common/AnimatedSelect";
import DataTable from "../../components/common/DataTable";
import StatusBadge from "../../components/common/StatusBadge";
import PriorityBadge from "../../components/common/PriorityBadge";
import PrimaryButton from "../../components/common/PrimaryButton";

const bookingData = [
  {
    id: "ISS-1001",
    title: "Broken Classroom Bench",
    category: "Furniture",
    priority: "Medium",
    status: "Resolved",
    location: "Room A-203",
    date: "12 Jul 2026",
  },
  {
    id: "ISS-1002",
    title: "Water Leakage",
    category: "Plumbing",
    priority: "High",
    status: "In Progress",
    location: "Second Floor",
    date: "11 Jul 2026",
  },
  {
    id: "ISS-1003",
    title: "Fan Not Working",
    category: "Electrical",
    priority: "Medium",
    status: "Assigned",
    location: "Lab 3",
    date: "09 Jul 2026",
  },
  {
    id: "ISS-1004",
    title: "Window Glass Broken",
    category: "Infrastructure",
    priority: "High",
    status: "Pending",
    location: "Library",
    date: "08 Jul 2026",
  },
  {
    id: "ISS-1005",
    title: "Wall Painting Damage",
    category: "Painting",
    priority: "Low",
    status: "Resolved",
    location: "Block B",
    date: "05 Jul 2026",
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
    header: "Location",
    accessor: "location",
  },
  {
    header: "Reported On",
    accessor: "date",
  },
  {
    header: "Action",
    accessor: "action",
    render: () => (
      <PrimaryButton
        className="!px-5 !py-3"
        icon={<HiOutlineEye size={18} />}
      >
        View
      </PrimaryButton>
    ),
  },
];

const BookingHistory = () => {
  return (
   <section className="w-full">
     <div className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
   0
      
        <PageHeader
          title="Issue History"
          subtitle="Track every maintenance request submitted by you."
          breadcrumbs={[
            {
              label: "Dashboard",
              path: "/dashboard",
            },
            {
              label: "Issue History",
            },
          ]}
        />

       <div className="mt-8 rounded-[32px] border border-white/60 bg-white/80 p-8 shadow-[0_25px_70px_rgba(15,23,42,.08)] backdrop-blur-3xl">
  <div className="grid gap-6 lg:grid-cols-3">

  
          <SearchBar
            value=""
            placeholder="Search issue..."
            onChange={() => {}}
            onClear={() => {}}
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
        </div>
      </div>

        <DataTable
          columns={columns}
          data={bookingData}
          emptyMessage="No maintenance requests found."
        />

        <div className="mt-8 rounded-[36px] border border-indigo-100 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-10 text-white shadow-[0_25px_70px_rgba(15,23,42,.12)]">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <div className="flex items-center gap-3">
                <HiOutlineClipboardCheck size={32} />

                <h2 className="text-3xl font-black">
                  Need Another Report?
                </h2>
              </div>

              <p className="mt-4 max-w-2xl text-indigo-100">
                Submit a new maintenance request anytime. Our team will assign
                the appropriate worker and keep you updated throughout the
                process.
              </p>
            </div>

            <PrimaryButton
              icon={<HiOutlineSearch size={20} />}
              className="!bg-white !text-indigo-700"
            >
              Report New Issue
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingHistory;