import { FiStar, FiPhone, FiCheck } from 'react-icons/fi';

export default function OfferCard({ offer, onAccept, onContact }) {
  return (
    <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all transform hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          {/* Vendor Profile */}
          <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center text-2xl">
            👤
          </div>
          <div>
            <h4 className="font-semibold text-text-black">{offer.vendorName}</h4>
            <div className="flex items-center gap-1 text-sm text-text-gray">
              <FiStar size={16} className="text-warning" />
              <span>{offer.rating || 4.8} ({offer.reviews || 24} reviews)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Offer Details */}
      <div className="mb-4 pb-4 border-b border-gray-100">
        <div className="mb-3">
          <p className="text-sm text-text-gray">Offered Price</p>
          <p className="text-2xl font-bold text-primary-500">₹{offer.price}</p>
        </div>
        <div className="mb-3">
          <p className="text-sm text-text-gray">Availability</p>
          <p className="text-sm text-text-black">{offer.availability || 'Available within 2-3 days'}</p>
        </div>
      </div>

      {/* Message */}
      <div className="mb-6 p-3 bg-bg-light rounded-lg">
        <p className="text-sm text-text-gray">{offer.message}</p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => onContact && onContact(offer)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-primary-500 text-primary-500 rounded-lg hover:bg-primary-50 transition"
        >
          <FiPhone size={18} />
          <span className="hidden sm:inline">Contact</span>
        </button>
        <button
          onClick={() => onAccept && onAccept(offer)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-success text-white rounded-lg hover:bg-green-600 transition transform hover:scale-105"
        >
          <FiCheck size={18} />
          <span className="hidden sm:inline">Accept</span>
        </button>
      </div>
    </div>
  );
}
