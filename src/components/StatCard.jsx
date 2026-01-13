function StatCard({ title, value, desc }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <p className="text-gray-400 text-sm">{title}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
      <p className="text-gray-500 text-sm mt-1">{desc}</p>
    </div>
  );
}

function SignalRow({ wallet, action, token, confidence }) {
  return (
    <div className="grid grid-cols-4 text-sm py-3 border-b border-gray-800">
      <span className="font-mono text-gray-300">{wallet}</span>
      <span>{action}</span>
      <span>{token}</span>
      <span className="text-indigo-400">{confidence}%</span>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 text-white">
      {/* HEADER */}
      <h1 className="text-4xl font-bold">Dashboard</h1>
      <p className="text-gray-400 mt-2 max-w-2xl">
        Real-time on-chain intelligence derived from wallet behavior,
        capital movement, and historical performance patterns.
      </p>

      {/* STATS */}
      <div className="grid md:grid-cols-4 gap-6 mt-10">
        <StatCard
          title="Tracked Wallets"
          value="3,412"
          desc="High-signal wallets monitored"
        />
        <StatCard
          title="Signals Generated"
          value="18,906"
          desc="Across all supported chains"
        />
        <StatCard
          title="Active Narratives"
          value="47"
          desc="Sector-level capital trends"
        />
        <StatCard
          title="Avg Accuracy"
          value="76.4%"
          desc="Backtested signal accuracy"
        />
      </div>

      {/* SIGNALS TABLE */}
      <div className="mt-16 bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h2 className="text-2xl font-semibold">
          Recent High-Confidence Signals
        </h2>
        <p className="text-gray-400 text-sm mt-2">
          Signals triggered by statistically significant wallet behavior.
        </p>

        <div className="mt-6">
          <div className="grid grid-cols-4 text-xs text-gray-500 pb-2 border-b border-gray-800">
            <span>Wallet</span>
            <span>Action</span>
            <span>Token</span>
            <span>Confidence</span>
          </div>

          <SignalRow
            wallet="0xA3f...92D"
            action="Accumulation"
            token="ETH"
            confidence={82}
          />
          <SignalRow
            wallet="0x91E...4A1"
            action="Rotation"
            token="ARB"
            confidence={76}
          />
          <SignalRow
            wallet="0xF2C...9B8"
            action="Distribution"
            token="SOL"
            confidence={71}
          />
        </div>
      </div>
    </div>
  );
}
