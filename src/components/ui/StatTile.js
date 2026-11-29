export default function StatTile({ label, value, pulse = false }) {
  return (
    <div className="flex justify-between text-xs uppercase font-mono tracking-wider">
      <span className="text-cyan-400/60">{label}</span>
      <span className="text-cyan-300 flex items-center gap-1.5">
        {pulse && <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_#00FFFF]" />}
        {value}
      </span>
    </div>
  );
}
