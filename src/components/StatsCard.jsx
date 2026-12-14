export default function StatsCard({ label, value, icon }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center">
      <span className="text-4xl">{icon}</span>
      <div className="font-bold text-2xl text-red-600 mt-2">{value}</div>
      <div className="text-gray-700">{label}</div>
    </div>
  );
}
