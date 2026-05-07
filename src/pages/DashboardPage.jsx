export default function DashboardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-3xl bg-white p-8 shadow-soft border border-slate-200">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Overview</p>
        <h2 className="mt-4 text-2xl font-semibold text-slate-900">Your service dashboard</h2>
        <p className="mt-3 text-slate-600">Manage bookings, update your profile, and keep your availability current.</p>
      </div>
      <div className="rounded-3xl bg-white p-8 shadow-soft border border-slate-200">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Active bookings</p>
        <p className="mt-4 text-4xl font-bold text-slate-900">12</p>
        <p className="mt-2 text-slate-600">Pending confirmations and upcoming appointments.</p>
      </div>
      <div className="rounded-3xl bg-white p-8 shadow-soft border border-slate-200">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Customer reviews</p>
        <p className="mt-4 text-4xl font-bold text-slate-900">4.8★</p>
        <p className="mt-2 text-slate-600">Average rating from recent service orders.</p>
      </div>
    </div>
  );
}
