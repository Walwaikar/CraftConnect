import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function DashboardLayout() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-950 text-white py-5 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Provider dashboard</p>
            <h1 className="text-2xl font-semibold">Welcome back{user ? `, ${user.email}` : ''}</h1>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Link to="/dashboard/profile" className="rounded-full bg-slate-800 px-4 py-2 hover:bg-slate-700 transition">Profile</Link>
            <Link to="/dashboard/bookings" className="rounded-full bg-brand-600 px-4 py-2 hover:bg-brand-500 transition">Bookings</Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </div>
    </div>
  );
}
