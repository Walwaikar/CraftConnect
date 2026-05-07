export default function CategoryCard({ title, icon, description, onClick }) {
  return (
    <button onClick={onClick} className="w-full text-left rounded-3xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-800 mb-4 text-xl">{icon}</div>
      <h4 className="text-lg font-semibold text-slate-900">{title}</h4>
      <p className="text-sm text-slate-500 mt-2">{description}</p>
    </button>
  );
}
