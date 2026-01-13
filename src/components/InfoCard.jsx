export default function InfoCard({ title, desc }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-indigo-500 transition">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="text-gray-400 mt-2 text-sm">{desc}</p>
    </div>
  );
}
