import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlineIdentification,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlineAcademicCap,
} from "react-icons/hi";

import Avatar from "../../components/common/Avatar";
import FormCard from "../../components/common/FormCard";
import AnimatedInput from "../../components/common/AnimatedInput";
import AnimatedSelect from "../../components/common/AnimatedSelect";
import PrimaryButton from "../../components/common/PrimaryButton";
import PageHeader from "../../components/common/PageHeader";

const roleOptions = [
  {
    value: "parent",
    label: "Parent",
  },
  {
    value: "teacher",
    label: "Teacher",
  },
];

const Profile = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-cyan-50/30 px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <PageHeader
          title="My Profile"
          subtitle="Manage your personal information and account settings."
          breadcrumbs={[
            {
              label: "Dashboard",
              path: "/dashboard",
            },
            {
              label: "Profile",
            },
          ]}
        />

        <div className="grid gap-8 lg:grid-cols-3">
          <FormCard className="h-fit">
            <div className="flex flex-col items-center">
              <Avatar
                name="John Doe"
                size="xl"
                online
              />

              <h2 className="mt-6 text-3xl font-black text-slate-900">
                John Doe
              </h2>

              <p className="mt-2 text-slate-500">
                Parent
              </p>

              <div className="mt-8 w-full space-y-4">
                <div className="rounded-2xl bg-indigo-50 p-4">
                  <p className="text-sm text-slate-500">
                    School ID
                  </p>

                  <h3 className="mt-1 font-bold text-slate-800">
                    SCH-10235
                  </h3>
                </div>

                <div className="rounded-2xl bg-emerald-50 p-4">
                  <p className="text-sm text-slate-500">
                    Issues Reported
                  </p>

                  <h3 className="mt-1 font-bold text-emerald-700">
                    18
                  </h3>
                </div>

                <div className="rounded-2xl bg-amber-50 p-4">
                  <p className="text-sm text-slate-500">
                    Resolved
                  </p>

                  <h3 className="mt-1 font-bold text-amber-700">
                    16
                  </h3>
                </div>
              </div>
            </div>
          </FormCard>

          <div className="lg:col-span-2">
            <FormCard
              title="Personal Information"
              subtitle="Update your profile information."
            >
              <div className="grid gap-6 md:grid-cols-2">
                <AnimatedInput
                  label="Full Name"
                  placeholder="John Doe"
                  icon={<HiOutlineUser size={20} />}
                />

                <AnimatedInput
                  label="Email"
                  type="email"
                  placeholder="john@example.com"
                  icon={<HiOutlineMail size={20} />}
                />

                <AnimatedInput
                  label="School ID"
                  placeholder="SCH-10235"
                  icon={<HiOutlineIdentification size={20} />}
                />

                <AnimatedSelect
                  label="Role"
                  options={roleOptions}
                />

                <AnimatedInput
                  label="Phone Number"
                  placeholder="+91 9876543210"
                  icon={<HiOutlinePhone size={20} />}
                />

                <AnimatedInput
                  label="School"
                  placeholder="ABC Public School"
                  icon={<HiOutlineAcademicCap size={20} />}
                />

                <div className="md:col-span-2">
                  <AnimatedInput
                    label="Address"
                    placeholder="School / Home Address"
                    icon={<HiOutlineLocationMarker size={20} />}
                  />
                </div>
              </div>

              <div className="pt-4">
                <PrimaryButton>
                  Save Changes
                </PrimaryButton>
              </div>
            </FormCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;