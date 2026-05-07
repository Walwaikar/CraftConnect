export default function ProfilePage() {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-soft border border-slate-200">
      <h1 className="text-2xl font-semibold text-slate-900">Provider profile</h1>
      <p className="mt-3 text-slate-600">Update your skillset, portfolio, pricing, and service areas to attract more bookings.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Personal info</p>
          <p className="mt-4 text-slate-700">Name, phone, email, and location settings.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Service offerings</p>
          <p className="mt-4 text-slate-700">Manage your services, rates, and availability.</p>
        </div>
      </div>
    </div>
  );
}
