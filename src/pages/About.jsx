import { motion } from "framer-motion";

export default function About() {
  return (
    <main className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">
        {/* HEADER */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl mb-20"
        >
          <h1 className="text-4xl font-semibold mb-6">About INFYNX</h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            INFYNX is an intelligence infrastructure platform purpose-built for
            decentralized financial markets. We transform fragmented on-chain
            activity, market narratives, and behavioral data into structured,
            permissioned intelligence designed for real-world decisions.
          </p>
        </motion.section>

        {/* PROBLEM */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-16 mb-24"
        >
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Why financial intelligence is broken
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              Modern markets depend on data, yet the most valuable intelligence
              remains scattered across private dashboards, informal networks,
              and opaque tooling with little verification or accountability.
            </p>
            <p className="text-slate-400 leading-relaxed">
              This fragmentation creates structural information asymmetry,
              limits reproducibility, and introduces execution risk for
              institutions and serious market participants.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <h3 className="text-xl font-medium mb-4">
              Our approach
            </h3>
            <p className="text-slate-400 leading-relaxed">
              INFYNX treats intelligence as infrastructure — modular,
              composable, and permission-aware. Every signal, dataset, and
              insight is built with provenance, access control, and distribution
              logic embedded at the core.
            </p>
          </div>
        </motion.section>

        {/* PRINCIPLES */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="text-2xl font-semibold mb-12">
            Our core principles
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <Principle
              title="Trust by Architecture"
              desc="Verification, attribution, and auditability are embedded
              across the full intelligence lifecycle."
            />
            <Principle
              title="Composable by Default"
              desc="Signals and datasets are modular, interoperable, and designed
              to integrate across research and execution workflows."
            />
            <Principle
              title="Built for Decisions"
              desc="We optimize for accuracy, latency, and relevance — not
              engagement metrics or surface-level analytics."
            />
          </div>
        </motion.section>

        {/* FUTURE */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="border-t border-slate-800 pt-20 max-w-4xl"
        >
          <h2 className="text-2xl font-semibold mb-4">
            Looking forward
          </h2>
          <p className="text-slate-400 leading-relaxed mb-6">
            As intelligence itself becomes an asset class, we believe the next
            generation of financial systems will be built on open yet
            permissioned data infrastructure.
          </p>
          <p className="text-slate-400 leading-relaxed">
            INFYNX is being designed for institutions, researchers, and
            professional market participants who demand transparency,
            reliability, and control at scale.
          </p>
        </motion.section>
      </div>
    </main>
  );
}

function Principle({ title, desc }) {
  return (
    <div>
      <h3 className="text-lg font-medium mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{desc}</p>
    </div>
  );
}
