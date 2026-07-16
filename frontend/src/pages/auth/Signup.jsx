import { Link } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlineIdentification,
} from "react-icons/hi";
import { HiArrowRight } from "react-icons/hi2";

import AuthLayout from "../../components/common/AuthLayout";
import AuthIllustration from "../../components/common/AuthIllustration";
import FormCard from "../../components/common/FormCard";
import AnimatedInput from "../../components/common/AnimatedInput";
import AnimatedSelect from "../../components/common/AnimatedSelect";
import AnimatedCheckbox from "../../components/common/AnimatedCheckbox";
import PasswordInput from "../../components/common/PasswordInput";
import PrimaryButton from "../../components/common/PrimaryButton";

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

const Signup = () => {
  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Join the School Facility Reporting Portal and help build a safer, smarter and well-maintained school environment."
      imageContent={<AuthIllustration />}
    >
      <FormCard
        title="Register"
        subtitle="Fill in your information to create your account."
      >
        <form className="space-y-6">
          <AnimatedInput
            label="Full Name"
            name="name"
            placeholder="Enter your full name"
            icon={<HiOutlineUser size={20} />}
            required
          />

          <AnimatedInput
            label="Email Address"
            type="email"
            name="email"
            placeholder="Enter your email"
            icon={<HiOutlineMail size={20} />}
            required
          />

          <AnimatedInput
            label="School ID"
            name="schoolId"
            placeholder="Enter your School ID"
            icon={<HiOutlineIdentification size={20} />}
            required
          />

          <AnimatedSelect
            label="Role"
            name="role"
            required
            options={roleOptions}
            placeholder="Select your role"
          />

          <PasswordInput
            label="Password"
            name="password"
            placeholder="Create a password"
            required
          />

          <PasswordInput
            label="Confirm Password"
            name="confirmPassword"
            placeholder="Confirm your password"
            required
          />

          <AnimatedCheckbox
            id="terms"
            label="I agree to the Terms & Conditions and Privacy Policy."
          />

          <PrimaryButton
            type="submit"
            fullWidth
            icon={<HiArrowRight size={20} />}
          >
            Create Account
          </PrimaryButton>

          <div className="text-center">
            <span className="text-slate-500">
              Already have an account?{" "}
            </span>

            <Link
              to="/login"
              className="font-semibold text-indigo-600 transition hover:text-indigo-700"
            >
              Sign In
            </Link>
          </div>
        </form>
      </FormCard>
    </AuthLayout>
  );
};

export default Signup;