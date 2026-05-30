import { useState, useEffect } from 'react';
import { FiDollarSign, FiCalendar, FiMapPin, FiStar, FiTrendingDown } from 'react-icons/fi';
import { toast } from 'react-toastify';

export default function VendorRequestCard({ request, onBidSubmitted }) {
  const [showBidForm, setShowBidForm] = useState(false);
  const [bidData, setBidData] = useState({
    bidAmount: request.budgetMin || '',
    description: '',
    estimatedDays: '',
  });
  const [loading, setLoading] = useState(false);
  const [competitorBids, setCompetitorBids] = useState([]);
  const [showCompetitors, setShowCompetitors] = useState(false);

  // Check if user already bid
  const userBid = request.bids?.find(bid => bid.vendorId === localStorage.getItem('vendorId'));

  const handleBidChange = (e) => {
    const { name, value } = e.target;
    setBidData(prev => ({
      ...prev,
      [name]: name === 'bidAmount' ? parseInt(value) || '' : value
    }));
  };

  const handleSubmitBid = async (e) => {
    e.preventDefault();
    if (!bidData.bidAmount || !bidData.estimatedDays) {
      toast.warning('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      // This would call the backend submitBid function
      toast.success('Bid submitted successfully!');
      setShowBidForm(false);
      setBidData({ bidAmount: request.budgetMin || '', description: '', estimatedDays: '' });
      onBidSubmitted?.();
    } catch (error) {
      toast.error('Failed to submit bid');
    } finally {
      setLoading(false);
    }
  };

  const handleViewCompetitors = () => {
    setShowCompetitors(!showCompetitors);
    if (!showCompetitors && request.bids?.length > 0) {
      // Sort bids by price
      const sorted = [...request.bids].sort((a, b) => a.bidAmount - b.bidAmount);
      setCompetitorBids(sorted);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow mb-4 border-l-4 border-blue-500">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900">{request.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{request.description}</p>
        </div>
        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded">
          {request.category}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-4 text-sm">
        <div className="flex items-center text-gray-700">
          <FiDollarSign className="mr-2 text-green-600" />
          <span>₹{request.budgetMin}-{request.budgetMax}</span>
        </div>
        <div className="flex items-center text-gray-700">
          <FiMapPin className="mr-2 text-red-600" />
          <span>{request.location}</span>
        </div>
        <div className="flex items-center text-gray-700">
          <FiCalendar className="mr-2 text-purple-600" />
          <span>{new Date(request.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center text-gray-700">
          <FiTrendingDown className="mr-2 text-orange-600" />
          <span>{request.bids?.length || 0} bids</span>
        </div>
      </div>

      {/* Competitor Bids Preview */}
      {request.bids && request.bids.length > 0 && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <button
            onClick={handleViewCompetitors}
            className="text-sm font-semibold text-blue-600 hover:text-blue-800 flex items-center mb-2"
          >
            <FiTrendingDown className="mr-1" />
            {showCompetitors ? 'Hide' : 'View'} Market Prices ({request.bids.length})
          </button>
          {showCompetitors && (
            <div className="space-y-2">
              {competitorBids.map((bid, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm bg-white p-2 rounded">
                  <div>
                    <p className="font-medium text-gray-800">{bid.vendorName}</p>
                    <p className="text-xs text-gray-500">⭐ {bid.vendorRating}/5</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">₹{bid.bidAmount}</p>
                    <p className="text-xs text-gray-500">{bid.estimatedDays} days</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2 flex-wrap">
        {!userBid ? (
          <>
            <button
              onClick={() => setShowBidForm(!showBidForm)}
              className="flex-1 min-w-[150px] bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition"
            >
              {showBidForm ? 'Cancel' : 'Submit Bid'}
            </button>
            {userBid && (
              <span className="text-sm text-green-600 font-semibold">✓ Bid submitted</span>
            )}
          </>
        ) : (
          <div className="flex-1 bg-green-50 text-green-700 font-semibold py-2 px-4 rounded text-center">
            ✓ Your bid: ₹{userBid.bidAmount}
          </div>
        )}
      </div>

      {/* Bid Form */}
      {showBidForm && (
        <form onSubmit={handleSubmitBid} className="mt-4 p-4 bg-blue-50 rounded-lg border-l-2 border-blue-500">
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Bid Amount (₹)
              </label>
              <input
                type="number"
                name="bidAmount"
                value={bidData.bidAmount}
                onChange={handleBidChange}
                min={request.budgetMin}
                max={request.budgetMax}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter your bid amount"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Budget range: ₹{request.budgetMin}-{request.budgetMax}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Estimated Completion Days
              </label>
              <input
                type="number"
                name="estimatedDays"
                value={bidData.estimatedDays}
                onChange={handleBidChange}
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="e.g., 3"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brief Description (Optional)
              </label>
              <textarea
                name="description"
                value={bidData.description}
                onChange={handleBidChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                placeholder="Tell the user why you're the best choice..."
                rows="3"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded transition"
            >
              {loading ? 'Submitting...' : 'Submit Your Bid'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
