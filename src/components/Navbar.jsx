import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const navClasses = ({ isActive }) => isActive ? 'text-slate-900 font-semibold' : 'text-slate-600 hover:text-slate-900 transition';

export default function Navbar() {
  const auth = useAuth();

  return (
    <header className="backdrop-blur-xl sticky top-0 z-40 bg-white/90 shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="text-xl font-bold text-slate-900">CraftConnect</Link>
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={navClasses}>Home</NavLink>
          <NavLink to="/providers" className={navClasses}>Services</NavLink>
          {auth.user && <NavLink to="/dashboard" className={navClasses}>Dashboard</NavLink>}
        </nav>
        <div className="flex items-center gap-3">
          {auth.user ? (
            <>
              <span className="text-sm text-slate-700">{auth.user.email}</span>
              <button onClick={auth.signOut} className="rounded-full bg-slate-900 text-white px-4 py-2 text-sm hover:bg-slate-700 transition">Sign out</button>
            </>
          ) : (
            <Link to="/auth" className="rounded-full bg-slate-900 text-white px-4 py-2 text-sm hover:bg-slate-700 transition">Login / Signup</Link>
          )}
        </div>
      </div>
    </header>
  );
}
