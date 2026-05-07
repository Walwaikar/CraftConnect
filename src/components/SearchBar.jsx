export default function SearchBar({ query, onSearch, onCategory }) {
  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col gap-4 sm:flex-row sm:items-center">
      <input
        value={query}
        onChange={e => onSearch(e.target.value)}
        placeholder="Search services or professionals"
        className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-brand-500"
      />
      <select onChange={e => onCategory(e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none focus:ring-2 focus:ring-brand-500">
        <option value="">All categories</option>
        <option value="Electrician">Electrician</option>
        <option value="Plumber">Plumber</option>
        <option value="Painter">Painter</option>
        <option value="Carpenter">Carpenter</option>
        <option value="Cleaner">Cleaner</option>
        <option value="AC Repair">AC Repair</option>
        <option value="Appliance Repair">Appliance Repair</option>
      </select>
    </div>
  );
}
