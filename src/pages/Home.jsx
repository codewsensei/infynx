import { ArrowRight, ShieldCheck, Database, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="bg-slate-950 text-white">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl font-semibold leading-tight mb-8">
            Financial Intelligence,
            <br />
            <span className="text-indigo-400">
              Engineered for On-Chain Markets
            </span>
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed mb-10">
            INFYNX is building a next-generation intelligence layer for Web3
            finance. We convert raw on-chain activity, market narratives, and
            behavioral data into structured insights designed for real
            decision-making.
          </p>

          <div className="flex gap-4">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-7 py-3 rounded-xl font-medium transition"
              >
                Request Access <ArrowRight size={18} />
              </Link>
            </motion.div>

            <Link
              to="/about"
              className="px-7 py-3 rounded-xl border border-slate-700 hover:bg-slate-900 transition"
            >
              Explore Platform
            </Link>
          </div>
        </motion.div>
      </section>

      {/* NARRATIVE */}
      <section className="border-t border-slate-800">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16"
        >
          <div>
            <h2 className="text-3xl font-semibold mb-6">
              Markets reward information asymmetry.
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              In digital asset markets, intelligence is scattered across wallets,
              contracts, narratives, and private networks.
            </p>
            <p className="text-slate-400 leading-relaxed">
              INFYNX consolidates these fragmented inputs into permissioned,
              auditable intelligence layers.
            </p>
          </div>

          <div className="space-y-6">
            <Point
              icon={<ShieldCheck size={22} />}
              title="Verifiable by Design"
              desc="Every signal is traceable and grounded in transparent data sources."
            />
            <Point
              icon={<Database size={22} />}
              title="Composable Intelligence Stack"
              desc="API-first signals designed for research and execution."
            />
            <Point
              icon={<TrendingUp size={22} />}
              title="Institution-Grade Outputs"
              desc="Built for capital allocation, not noise."
            />
          </div>
        </motion.div>
      </section>

      {/* USE CASES */}
      <section className="bg-slate-900/40 border-t border-slate-800">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-6 py-24"
        >
          <h2 className="text-3xl font-semibold mb-14">
            Who INFYNX is built for
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            <UseCase
              title="Funds & Institutions"
              desc="Track capital flows and structural market shifts with auditable data."
            />
            <UseCase
              title="Analysts & Researchers"
              desc="Work with clean, labeled datasets for long-horizon analysis."
            />
            <UseCase
              title="Professional Traders"
              desc="Detect liquidity and narrative momentum before price reacts."
            />
          </div>
        </motion.div>
      </section>

      {/* CLOSING */}
      <section className="border-t border-slate-800">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-6 py-24 text-center"
        >
          <h2 className="text-3xl font-semibold mb-6">
            Intelligence is becoming infrastructure.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-10">
            INFYNX is building the rails that will define how capital navigates
            decentralized markets.
          </p>

          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-8 py-3 rounded-xl font-medium transition"
            >
              Get early access <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}

function Point({ icon, title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="text-indigo-400 mt-1">{icon}</div>
      <div>
        <h3 className="font-medium mb-1">{title}</h3>
        <p className="text-slate-400 text-sm">{desc}</p>
      </div>
    </div>
  );
}

function UseCase({ title, desc }) {
  return (
    <div>
      <h3 className="text-xl font-medium mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{desc}</p>
    </div>
  );
}
