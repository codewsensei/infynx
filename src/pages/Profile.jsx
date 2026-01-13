import { Mail, Shield, Pencil, LogOut } from "lucide-react";
import { motion } from "framer-motion";

export default function Profile() {
  const user = {
    name: "codewsensei",
    email: "codewsensei@email.com",
    role: "Developer",
    joined: "Jan 2026",
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        whileHover={{ y: -6 }}
        className="relative w-full max-w-3xl"
      >
        {/* ambient glow */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-transparent to-cyan-400/10 blur-xl" />

        {/* CARD */}
        <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-10 overflow-hidden">
          {/* inner hairline */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none border border-white/5" />

          {/* HEADER */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
            <div className="flex items-center gap-5">
              <motion.div
                whileHover={{ scale: 1.06 }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-3xl font-bold shadow-lg shadow-indigo-500/30"
              >
                {user.name[0].toUpperCase()}
              </motion.div>

              <div>
                <h2 className="text-2xl font-semibold text-white">
                  {user.name}
                </h2>
                <p className="text-sm text-slate-400">
                  Member since {user.joined}
                </p>

                <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {user.role}
                </span>
              </div>
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="self-start md:self-center px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition font-medium"
            >
              <Pencil size={16} className="inline mr-2" />
              Edit Profile
            </motion.button>
          </div>

          {/* INFO GRID */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="grid sm:grid-cols-2 gap-6 mb-12"
          >
            <InfoItem icon={<Mail size={18} />} label="Email" value={user.email} />
            <InfoItem
              icon={<Shield size={18} />}
              label="Access Tier"
              value="Early access"
            />
          </motion.div>

          {/* FOOTER ACTION */}
          <div className="flex justify-end">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 transition text-slate-300"
            >
              <LogOut size={16} />
              Sign out
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="flex items-start gap-3 bg-slate-800/50 border border-slate-700 rounded-2xl p-5"
    >
      <div className="text-indigo-400 mt-0.5">{icon}</div>
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p className="font-medium text-white">{value}</p>
      </div>
    </motion.div>
  );
}
