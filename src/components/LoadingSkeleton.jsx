export default function LoadingSkeleton({ rows = 3 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="h-28 rounded-3xl bg-slate-200 animate-pulse" />
      ))}
    </div>
  );
}
