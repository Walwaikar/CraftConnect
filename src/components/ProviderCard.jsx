import { Link } from 'react-router-dom';

export default function ProviderCard({ provider }) {
  return (
    <article className="group rounded-3xl bg-white shadow-soft overflow-hidden border border-slate-200 hover:-translate-y-1 transition">
      <div className="p-5">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{provider.name || provider.serviceName}</h3>
            <p className="text-sm text-slate-500 mt-1">{provider.profession || provider.category}</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{provider.rating ?? 4.8}★</span>
        </div>
        <p className="text-sm leading-6 text-slate-600 line-clamp-2">{provider.description || 'Trusted specialist with great local reviews.'}</p>
      </div>
      <div className="border-t border-slate-100 p-5 bg-slate-50 flex items-center justify-between">
        <span className="text-slate-900 font-semibold">₹{provider.price ?? 1200}</span>
        <Link to={`/providers/${provider.providerId || provider.id}`} className="text-brand-600 font-semibold hover:text-brand-500">View profile</Link>
      </div>
    </article>
  );
}
