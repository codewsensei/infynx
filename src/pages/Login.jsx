import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8"
      >
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-white">Welcome back</h1>
          <p className="text-slate-400 mt-2 text-sm">
            Access your InfoFi dashboard securely
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5">
          <Input label="Email" type="email" placeholder="you@infofi.xyz" />
          <Input label="Password" type="password" placeholder="••••••••" />

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400 hover:text-white cursor-pointer">
              Forgot password?
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-slate-950 font-medium py-2.5 rounded-lg hover:bg-slate-200 transition"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-slate-400 text-sm text-center mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-white hover:underline">
            Get access
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

function Input({ label, type, placeholder }) {
  return (
    <div>
      <label className="block text-sm text-slate-400 mb-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-white transition"
      />
    </div>
  );
}
