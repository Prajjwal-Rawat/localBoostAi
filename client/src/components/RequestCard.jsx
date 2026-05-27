import { FiClock, FiMapPin, FiTrendingUp } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function RequestCard({ request }) {
  return (
    <Link to={`/request/${request.id}`}>
      <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all transform hover:-translate-y-1 cursor-pointer h-full">
        {/* Header */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-text-black mb-2">{request.title}</h3>
          <div className="flex items-center justify-between">
            <span className="text-sm bg-primary-100 text-primary-600 px-3 py-1 rounded-full">
              {request.category}
            </span>
            <span className="text-sm font-semibold text-primary-500">₹{request.budget}</span>
          </div>
        </div>

        {/* Description Preview */}
        <p className="text-text-gray text-sm mb-4 line-clamp-2">
          {request.description}
        </p>

        {/* Footer Info */}
        <div className="space-y-2 mb-4 pb-4 border-t border-gray-100 pt-4">
          <div className="flex items-center gap-2 text-sm text-text-gray">
            <FiMapPin size={16} />
            <span>{request.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-gray">
            <FiClock size={16} />
            <span>{request.timePosted || '2 hours ago'}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-gray">
            <FiTrendingUp size={16} />
            <span>{request.offers || 0} offers received</span>
          </div>
        </div>

        {/* CTA Button */}
        <button className="w-full bg-primary-500 text-white py-2 rounded-lg font-semibold hover:bg-primary-600 transition-all transform hover:scale-105">
          Send Offer
        </button>
      </div>
    </Link>
  );
}
