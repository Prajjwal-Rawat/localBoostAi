import { useState, useEffect } from 'react';
import { FiSliders } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RequestCard from '../components/RequestCard';
import { getAuthUser } from '../services/authService';
import { getUserRequests } from '../services/requestService';

const mockRequests = [
  {
    id: 1,
    title: 'AC Repair needed urgently',
    category: 'AC Repair',
    budget: '₹3000-5000',
    description: 'My AC is not cooling properly. Need urgent repair...',
    location: 'Bangalore',
    timePosted: '2 hours ago',
    offers: 5,
  },
  {
    id: 2,
    title: 'Electrical wiring for new room',
    category: 'Electrician',
    budget: '₹8000-12000',
    description: 'Need to install new electrical points and wiring...',
    location: 'Bangalore',
    timePosted: '4 hours ago',
    offers: 3,
  },
  {
    id: 3,
    title: 'Bathroom plumbing repair',
    category: 'Plumber',
    budget: '₹2000-3000',
    description: 'Leaking tap and drain issues need fixing...',
    location: 'Bangalore',
    timePosted: '6 hours ago',
    offers: 8,
  },
  {
    id: 4,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 5,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 6,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 7,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 8,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 9,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 10,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 11,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 12,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 13,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 14,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 15,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 16,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 17,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 18,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 19,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 20,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 21,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
  {
    id: 22,
    title: 'House painting - 3 rooms',
    category: 'Painter',
    budget: '₹15000-20000',
    description: 'Need professional painting for living room, bedroom...',
    location: 'Bangalore',
    timePosted: '1 day ago',
    offers: 12,
  },
];

export default function BrowseRequests() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [userRequests, setUserRequests] = useState([]);

  const user = getAuthUser();
  const isUser = user?.role === 'user';
  const requestsPerPage = 8;

  const categories = [
    'All',
    'Electrician',
    'Plumber',
    'AC Repair',
    'Carpenter',
    'Painter',
    'Construction',
    'Cleaning',
  ];

  useEffect(() => {
    if (isUser) {
      setUserRequests(getUserRequests());
    }
  }, [isUser]);

  const filteredRequests = (isUser ? userRequests : mockRequests).filter((req) => {
    if (selectedCategory !== 'All' && req.category !== selectedCategory) {
      return false;
    }

    return true;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredRequests.length / requestsPerPage);

  const startIndex = (currentPage - 1) * requestsPerPage;
  const endIndex = startIndex + requestsPerPage;

  const currentRequests = filteredRequests.slice(startIndex, endIndex);

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <Navbar />

      <div className="pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4">

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                {isUser ? 'Your Requests' : 'Browse Service Requests'}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-gray-500">
                {isUser
                  ? 'Review only your posted requests and track their progress.'
                  : 'Explore active service requests and find jobs near you.'}
              </p>
            </div>

            {/* Mobile filter button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow"
            >
              <FiSliders />
              Filters
            </button>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">

            {/* FILTERS */}
            <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden md:block'}`}>
              <div className="bg-white/80 backdrop-blur-xl border rounded-2xl shadow-lg p-5 sticky top-24">

                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <FiSliders className="text-blue-600" />
                  Filters
                </h3>

                {/* Category */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-gray-700">Category</h4>
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setCurrentPage(1);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg transition text-sm ${selectedCategory === cat
                            ? 'bg-blue-100 text-blue-700 font-semibold'
                            : 'hover:bg-gray-100 text-gray-600'
                          }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Budget */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-gray-700">Budget</h4>

                  <select
                    value={priceFilter}
                    onChange={(e) => setPriceFilter(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-200"
                  >
                    <option>All</option>
                    <option>Under ₹5000</option>
                    <option>₹5000-₹10000</option>
                    <option>Above ₹10000</option>
                  </select>
                </div>

                {/* Distance */}
                <div>
                  <h4 className="font-semibold mb-3 text-gray-700">Distance</h4>
                  <select className="w-full px-3 py-2 border rounded-lg text-sm">
                    <option>Any Distance</option>
                    <option>5 km</option>
                    <option>10 km</option>
                    <option>15 km</option>
                  </select>
                </div>
              </div>
            </div>

            {/* REQUESTS */}
            <div className="lg:col-span-3">
              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
                {currentRequests.map((request) => (
                  <RequestCard key={request.id} request={request} />
                ))}
              </div>

              {filteredRequests.length === 0 && (
                <div className="text-center py-12 bg-white rounded-2xl shadow">
                  <p className="text-gray-500 text-lg">
                    No requests found. Try adjusting filters.
                  </p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10 flex-wrap">

                {/* Prev */}
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-xl border text-sm font-medium transition ${currentPage === 1
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-white hover:bg-gray-100'
                    }`}
                >
                  Prev
                </button>

                {/* First Page */}
                {currentPage > 3 && (
                  <>
                    <button
                      onClick={() => setCurrentPage(1)}
                      className="w-10 h-10 cursor-pointer rounded-xl border bg-white hover:bg-gray-100"
                    >
                      1
                    </button>

                    {currentPage > 4 && (
                      <span className="px-2 text-gray-500">...</span>
                    )}
                  </>
                )}

                {/* Dynamic Pages */}
                {[...Array(totalPages)].map((_, index) => {
                  const page = index + 1;

                  if (
                    page === currentPage ||
                    page === currentPage - 1 ||
                    page === currentPage - 2 ||
                    page === currentPage + 1 ||
                    page === currentPage + 2
                  ) {
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-10 h-10 cursor-pointer rounded-xl text-sm font-semibold transition ${currentPage === page
                            ? 'bg-blue-600 text-white shadow-lg'
                            : 'bg-white border hover:bg-gray-100'
                          }`}
                      >
                        {page}
                      </button>
                    );
                  }

                  return null;
                })}

                {/* Last Page */}
                {currentPage < totalPages - 2 && (
                  <>
                    {currentPage < totalPages - 3 && (
                      <span className="px-2 text-gray-500">...</span>
                    )}

                    <button
                      onClick={() => setCurrentPage(totalPages)}
                      className="w-10 h-10 cursor-pointer rounded-xl border bg-white hover:bg-gray-100"
                    >
                      {totalPages}
                    </button>
                  </>
                )}

                {/* Next */}
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-xl border text-sm font-medium transition ${currentPage === totalPages
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-white hover:bg-gray-100'
                    }`}
                >
                  Next
                </button>

              </div>
            )}

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}