export default function BookingsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-soft border border-slate-200">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Bookings</p>
            <h1 className="text-3xl font-semibold text-slate-900">Manage your requests</h1>
          </div>
          <button className="rounded-3xl bg-brand-600 px-5 py-3 text-white hover:bg-brand-500 transition">New request</button>
        </div>
      </div>
      <div className="rounded-3xl bg-white p-8 shadow-soft border border-slate-200">
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <div>
              <p className="font-semibold text-slate-900">Booking #A001</p>
              <p className="text-sm text-slate-500">Electrician service for Rajesh Kumar</p>
            </div>
            <span className="rounded-full bg-emerald-100 text-emerald-700 px-4 py-2 text-sm">Confirmed</span>
          </div>
          <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <div>
              <p className="font-semibold text-slate-900">Booking #A002</p>
              <p className="text-sm text-slate-500">Plumbing repair for Priya Sharma</p>
            </div>
            <span className="rounded-full bg-amber-100 text-amber-700 px-4 py-2 text-sm">Pending</span>
          </div>
        </div>
      </div>
    </div>
  );
}
