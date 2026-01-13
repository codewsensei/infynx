import { kpiStats, recentActivities, insights } from "../data/dummy";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h1 className="text-3xl font-semibold">
            Intelligence Dashboard
          </h1>
          <p className="text-slate-400 mt-2 max-w-2xl">
            A consolidated view of market signals, protocol health,
            and behavioral activity across the INFYNX intelligence network.
          </p>
        </motion.div>

        {/* KPI Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {kpiStats.map((stat) => (
            <div
              key={stat.id}
              className="bg-slate-900/70 backdrop-blur border border-slate-800 rounded-xl p-6"
            >
              <p className="text-slate-400 text-sm">
                {stat.title}
              </p>
              <h2 className="text-2xl font-semibold mt-2">
                {stat.value}
              </h2>
              <p className="text-sm mt-1 text-emerald-400">
                {stat.change} vs previous period
              </p>
            </div>
          ))}
        </motion.div>

        {/* Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {insights.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6"
            >
              <h3 className="text-lg font-medium">
                {item.title}
              </h3>
              <p className="text-slate-400 mt-2 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Activity Log */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-slate-900 border border-slate-800 rounded-xl p-6"
        >
          <h2 className="text-lg font-semibold mb-4">
            Network Activity
          </h2>

          <div className="space-y-4">
            {recentActivities.map((item) => (
              <div
                key={item.id}
                className="flex justify-between text-sm border-b border-slate-800 pb-3 last:border-0"
              >
                <div>
                  <p className="text-slate-300">
                    {item.action}
                  </p>
                  <p className="text-slate-500 text-xs mt-1">
                    {item.user}
                  </p>
                </div>
                <span className="text-slate-500">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
