import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-sm uppercase tracking-[0.25em] text-brand-600">404 error</p>
      <h1 className="mt-4 text-5xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-4 text-slate-600">The page you are looking for doesn’t exist or has been moved.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-slate-900 px-6 py-3 text-white hover:bg-slate-800 transition">Return home</Link>
    </div>
  );
}
