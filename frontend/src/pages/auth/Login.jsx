import { Link } from "react-router-dom";
import { HiOutlineMail } from "react-icons/hi";
import { HiArrowRight } from "react-icons/hi2";

import AuthLayout from "../../components/common/AuthLayout";
import AuthIllustration from "../../components/common/AuthIllustration";
import FormCard from "../../components/common/FormCard";
import AnimatedInput from "../../components/common/AnimatedInput";
import PasswordInput from "../../components/common/PasswordInput";
import AnimatedCheckbox from "../../components/common/AnimatedCheckbox";
import PrimaryButton from "../../components/common/PrimaryButton";

const Login = () => {
  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to report school infrastructure issues, track repair progress and manage maintenance requests."
      imageContent={<AuthIllustration />}
    >
      <FormCard
        title="Sign In"
        subtitle="Enter your credentials to continue."
      >
        <form className="space-y-6">
          <AnimatedInput
            label="Email Address"
            type="email"
            name="email"
            placeholder="Enter your email"
            icon={<HiOutlineMail size={20} />}
          />

          <PasswordInput
            label="Password"
            name="password"
            placeholder="Enter your password"
          />

          <div className="flex items-center justify-between">
            <AnimatedCheckbox
              id="rememberMe"
              label="Remember Me"
            />

            <button
              type="button"
              className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
            >
              Forgot Password?
            </button>
          </div>

          <PrimaryButton
            type="submit"
            fullWidth
            icon={<HiArrowRight size={20} />}
          >
            Login
          </PrimaryButton>

          <div className="text-center">
            <span className="text-slate-500">
              Don't have an account?{" "}
            </span>

            <Link
              to="/signup"
              className="font-semibold text-indigo-600 transition hover:text-indigo-700"
            >
              Create Account
            </Link>
          </div>
        </form>
      </FormCard>
    </AuthLayout>
  );
};

export default Login;