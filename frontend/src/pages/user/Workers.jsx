import { useMemo, useState } from "react";
import {
  HiOutlineSearch,
  HiOutlineFilter,
  HiOutlineLocationMarker,
  HiOutlineBadgeCheck,
  HiOutlineStar,
  HiOutlineBriefcase,
} from "react-icons/hi";

import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import AnimatedSelect from "../../components/common/AnimatedSelect";
import PrimaryButton from "../../components/common/PrimaryButton";
import Pagination from "../../components/common/Pagination";

const workers = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Maintenance Staff",
    experience: "6 Years",
    rating: 4.9,
    location: "Block A",
    verified: true,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43",
  },
  {
    id: 2,
    name: "Priya Verma",
    role: "Electrician",
    experience: "4 Years",
    rating: 4.8,
    location: "Block B",
    verified: true,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },
  {
    id: 3,
    name: "Amit Singh",
    role: "Carpenter",
    experience: "8 Years",
    rating: 4.7,
    location: "Block C",
    verified: true,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
  },
  {
    id: 4,
    name: "Neha Kapoor",
    role: "Plumber",
    experience: "5 Years",
    rating: 4.8,
    location: "Block D",
    verified: true,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
  },
];

const roleOptions = [
  {
    value: "",
    label: "All Roles",
  },
  {
    value: "Maintenance Staff",
    label: "Maintenance Staff",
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
];

const Workers = () => {
  const [search, setSearch] = useState("");
const [role, setRole] = useState("");
const [experience, setExperience] = useState("");

const filteredWorkers = useMemo(() => {
  return workers.filter((worker) => {
    const matchesSearch =
      worker.name.toLowerCase().includes(search.toLowerCase()) ||
      worker.role.toLowerCase().includes(search.toLowerCase()) ||
      worker.location.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      role === "" || worker.role === role;

    const workerExperience = parseInt(worker.experience);

    const matchesExperience =
      experience === "" ||
      workerExperience >= parseInt(experience);

    return (
      matchesSearch &&
      matchesRole &&
      matchesExperience
    );
  });
}, [search, role, experience]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-cyan-50/30 px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <PageHeader
          title="Maintenance Workers"
          subtitle="Browse verified maintenance professionals responsible for resolving infrastructure issues."
        />

        <div className="grid gap-5 rounded-[32px] border border-white/60 bg-white/70 p-6 shadow-xl backdrop-blur-3xl lg:grid-cols-4">
          <SearchBar
            value={search}
            placeholder="Search workers..."
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />

          <AnimatedSelect
  label="Role"
  value={role}
  onChange={(e) => setRole(e.target.value)}
  options={roleOptions}
/>
           
            
          

          <AnimatedSelect
  label="Experience"
  value={experience}
  onChange={(e) => setExperience(e.target.value)}
            options={[
              {
                value: "",
                label: "All Experience",
              },
              {
                value: "3",
                label: "3+ Years",
              },
              {
                value: "5",
                label: "5+ Years",
              },
              {
                value: "8",
                label: "8+ Years",
              },
            ]}
          />

         <PrimaryButton
  icon={<HiOutlineFilter size={20} />}
  className="mt-7"
  onClick={() => {}}
>
  Apply Filters
</PrimaryButton>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {filteredWorkers.map((worker) => (
            <div
              key={worker.id}
              className="group overflow-hidden rounded-[32px] border border-white/60 bg-white/80 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative">
                <img
                  src={worker.image}
                  alt={worker.name}
                  className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
                />

                {worker.verified && (
                  <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-emerald-500 px-3 py-1 text-sm font-semibold text-white">
                    <HiOutlineBadgeCheck />
                    Verified
                  </div>
                )}
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-black text-slate-900">
                  {worker.name}
                </h2>

                <p className="mt-2 font-medium text-indigo-600">
                  {worker.role}
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-slate-600">
                    <HiOutlineBriefcase />
                    {worker.experience}
                  </div>

                  <div className="flex items-center gap-3 text-slate-600">
                    <HiOutlineLocationMarker />
                    {worker.location}
                  </div>

                  <div className="flex items-center gap-3 text-amber-500">
                    <HiOutlineStar />
                    {worker.rating}
                  </div>
                </div>

                <PrimaryButton
                  className="mt-8 w-full"
                >
                  View Details
                </PrimaryButton>
              </div>
            </div>
          ))}
        </div>

        <Pagination
          currentPage={1}
          totalPages={5}
          onPageChange={() => {}}
        />
      </div>
    </div>
  );
};

export default Workers;