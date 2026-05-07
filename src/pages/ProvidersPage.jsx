import { useEffect, useState } from 'react';
import ProviderCard from '../components/ProviderCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';
import { fetchProviders } from '../services/providerService.js';

export default function ProvidersPage() {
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

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] bg-white p-8 shadow-soft border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">Browse professionals</h1>
        <p className="mt-3 text-slate-600">Search trusted service providers by skill, rating, or location.</p>
        <div className="mt-6">
          <SearchBar query={query} onSearch={setQuery} onCategory={setCategory} />
        </div>
      </div>

      {loading ? (
        <LoadingSkeleton rows={6} />
      ) : providers.length ? (
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {providers.map(provider => (
            <ProviderCard key={provider.providerId || provider.id} provider={provider} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white p-10 shadow-soft border border-slate-200 text-slate-600 text-center">No providers matched your search. Try a different category or keyword.</div>
      )}
    </div>
  );
}
