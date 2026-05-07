import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard.jsx';
import ProviderCard from '../components/ProviderCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';
import { categories } from '../utils/constants.js';
import { fetchProviders } from '../services/providerService.js';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchProviders({ q: query, category })
      .then(data => setProviders(data || []))
      .finally(() => setLoading(false));
  }, [query, category]);

  const featured = useMemo(() => providers.slice(0, 4), [providers]);

  return (
    <div className="space-y-16">
      <section className="rounded-[2.5rem] bg-white p-8 shadow-soft border border-slate-200">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-brand-100 px-4 py-2 text-brand-700 text-sm font-semibold">Professional home services marketplace</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight">Find trusted home service professionals in minutes.</h1>
            <p className="max-w-2xl text-slate-600 leading-8">Browse verified electricians, plumbers, painters, cleaners and more. Compare ratings, view portfolios, and book appointments with confidence.</p>
            <SearchBar query={query} onSearch={setQuery} onCategory={setCategory} />
          </div>
          <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft">
            <div className="text-sm uppercase tracking-[0.3em] text-slate-400 mb-6">Top service discovery</div>
            <div className="grid gap-4">
              <div className="rounded-3xl bg-slate-900 p-6">
                <p className="text-3xl font-semibold">240+</p>
                <p className="mt-2 text-slate-400">Verified professionals</p>
              </div>
              <div className="rounded-3xl bg-slate-900 p-6">
                <p className="text-3xl font-semibold">4.9/5</p>
                <p className="mt-2 text-slate-400">Average customer rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Categories</p>
            <h2 className="text-3xl font-semibold text-slate-900">Browse by service type</h2>
          </div>
          <Link to="/providers" className="text-brand-600 font-semibold hover:text-brand-500">View all services</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(categoryData => (
            <CategoryCard key={categoryData.title} {...categoryData} onClick={() => setCategory(categoryData.title)} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Featured professionals</p>
            <h2 className="text-3xl font-semibold text-slate-900">Top-rated pros in your area</h2>
          </div>
          <Link to="/providers" className="text-brand-600 font-semibold hover:text-brand-500">See more</Link>
        </div>
        {loading ? (
          <LoadingSkeleton rows={4} />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featured.length ? featured.map(provider => <ProviderCard key={provider.providerId || provider.id} provider={provider} />) : <div className="col-span-full rounded-3xl bg-white p-8 text-slate-600">No providers found. Try another search.</div>}
          </div>
        )}
      </section>

      <section className="rounded-[2.5rem] bg-gradient-to-r from-slate-900 via-slate-800 to-brand-700 p-10 text-white shadow-soft">
        <div className="grid gap-6 lg:grid-cols-2 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-200">Ready to book</p>
            <h2 className="text-4xl font-bold">Start your next home improvement project with confidence.</h2>
            <p className="mt-4 text-slate-200 max-w-xl">CraftConnect helps you connect with experienced local professionals for reliable support, transparent pricing, and real reviews.</p>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl bg-white bg-opacity-10 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Fast response</p>
              <p className="mt-3 text-lg font-semibold">Get booking approvals quickly</p>
            </div>
            <div className="rounded-3xl bg-white bg-opacity-10 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Verified professionals</p>
              <p className="mt-3 text-lg font-semibold">Choose trusted local experts</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
