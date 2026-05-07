import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProviderCard from '../components/ProviderCard.jsx';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';
import { fetchProviderById } from '../services/providerService.js';
import { fetchReviews } from '../services/reviewService.js';

export default function ProviderDetailPage() {
  const { id } = useParams();
  const [provider, setProvider] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchProviderById(id).then(setProvider),
      fetchReviews(id).then(setReviews)
    ]).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSkeleton rows={4} />;

  if (!provider) return <div className="text-center py-12 text-slate-600">Provider not found.</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="rounded-3xl bg-white shadow-soft border border-slate-200 p-8">
        <div className="flex items-start gap-6">
          <div className="h-24 w-24 rounded-3xl bg-slate-100 flex items-center justify-center text-3xl">👨‍🔧</div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-slate-900">{provider.name}</h1>
            <p className="text-slate-600 mt-2">{provider.profession}</p>
            <div className="flex items-center gap-4 mt-4">
              <span className="text-2xl font-semibold text-slate-900">₹{provider.price}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{provider.rating}★ ({provider.reviewCount} reviews)</span>
            </div>
          </div>
        </div>
        <p className="mt-6 text-slate-600 leading-7">{provider.description}</p>
        <div className="mt-6 flex gap-3">
          <button className="rounded-3xl bg-brand-600 text-white px-6 py-3 font-semibold hover:bg-brand-500 transition">Book now</button>
          <button className="rounded-3xl border border-slate-200 px-6 py-3 font-semibold hover:bg-slate-100 transition">Contact</button>
        </div>
      </div>

      <div className="rounded-3xl bg-white shadow-soft border border-slate-200 p-8">
        <h2 className="text-2xl font-semibold text-slate-900">Reviews</h2>
        <div className="mt-6 space-y-4">
          {reviews.length ? reviews.map(review => (
            <div key={review.id} className="border-b border-slate-100 pb-4 last:border-0">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-900">{review.customerName}</span>
                <span className="text-sm text-slate-500">{review.createdAt}</span>
                <span className="text-sm text-slate-700">{review.rating}★</span>
              </div>
              <p className="mt-2 text-slate-600">{review.comment}</p>
            </div>
          )) : <p className="text-slate-500">No reviews yet.</p>}
        </div>
      </div>
    </div>
  );
}
