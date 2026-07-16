import { Outlet } from "react-router-dom";
import AuthIllustration from "../components/common/AuthIllustration";

const AuthLayout = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-cyan-50">
      {/* Background Effects */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="absolute -right-32 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10">
        <div className="grid w-full overflow-hidden rounded-[40px] border border-white/60 bg-white/70 shadow-[0_35px_90px_rgba(15,23,42,.10)] backdrop-blur-3xl lg:grid-cols-2">
          {/* Left */}
          <div className="flex items-center justify-center p-8 md:p-12">
            <div className="w-full max-w-lg">
              <Outlet />
            </div>
          </div>

          {/* Right */}
          <div className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 lg:flex lg:items-center lg:justify-center">
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

            <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="relative z-10 flex items-center justify-center p-10">
              <AuthIllustration />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;