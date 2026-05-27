import { useState } from 'react';
import { FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import RequestCard from '../components/RequestCard';

const mockStats = [
  { label: 'Total Offers Sent', value: 48, icon: '📤' },
  { label: 'Offers Accepted', value: 12, icon: '✅' },
  { label: 'Avg Rating', value: '4.8', icon: '⭐' },
];

const mockRequests = [
  {
    id: 1,
    title: 'AC Repair needed urgently',
    category: 'AC Repair',
    budget: '₹3000-5000',
    description: 'My AC is not cooling properly...',
    location: 'Bangalore',
    timePosted: '2 hours ago',
    offers: 5,
  },
  {
    id: 2,
    title: 'Electrical wiring for new room',
    category: 'Electrician',
    budget: '₹8000-12000',
    description: 'Need to install new electrical points...',
    location: 'Bangalore',
    timePosted: '4 hours ago',
    offers: 3,
  },
  {
    id: 3,
    title: 'Bathroom plumbing repair',
    category: 'Plumber',
    budget: '₹2000-3000',
    description: 'Leaking tap and drain issues...',
    location: 'Bangalore',
    timePosted: '6 hours ago',
    offers: 8,
  },
];

export default function VendorDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('nearby');

  return (
    <div className="flex bg-bg-light min-h-screen">
      {/* Sidebar */}
      <div
        className={`fixed lg:static w-64 bg-white shadow-lg h-screen overflow-y-auto transition-transform lg:translate-x-0 z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          <h1 className="text-2xl font-bold text-primary-500 mb-8">LocalBoost AI</h1>

          <nav className="space-y-2">
            <button className="w-full text-left px-4 py-3 rounded-lg bg-primary-100 text-primary-600 font-semibold">
              Dashboard
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg text-text-gray hover:bg-gray-100">
              Browse Requests
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg text-text-gray hover:bg-gray-100">
              My Offers
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg text-text-gray hover:bg-gray-100">
              Profile
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg text-text-gray hover:bg-gray-100 flex items-center gap-2">
              <FiLogOut size={18} />
              Logout
            </button>
          </nav>
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-30"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Bar */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between lg:hidden">
          <h1 className="text-xl font-bold text-text-black">Dashboard</h1>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-text-black">Welcome, Vendor! 👋</h1>
            <p className="text-text-gray mt-2">Manage your offers and grow your business</p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {mockStats.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text-gray text-sm mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-primary-500">{stat.value}</p>
                  </div>
                  <div className="text-4xl">{stat.icon}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex gap-4 border-b border-gray-200 mb-6">
              <button
                onClick={() => setActiveTab('nearby')}
                className={`py-3 px-4 font-semibold border-b-2 transition ${
                  activeTab === 'nearby'
                    ? 'border-primary-500 text-primary-500'
                    : 'border-transparent text-text-gray hover:text-text-black'
                }`}
              >
                Requests Nearby
              </button>
              <button
                onClick={() => setActiveTab('offers')}
                className={`py-3 px-4 font-semibold border-b-2 transition ${
                  activeTab === 'offers'
                    ? 'border-primary-500 text-primary-500'
                    : 'border-transparent text-text-gray hover:text-text-black'
                }`}
              >
                My Offers
              </button>
            </div>

            {/* Content */}
            {activeTab === 'nearby' && (
              <div>
                <h3 className="text-xl font-bold text-text-black mb-6">Recent Requests Nearby</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {mockRequests.map((request) => (
                    <RequestCard key={request.id} request={request} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'offers' && (
              <div>
                <h3 className="text-xl font-bold text-text-black mb-6">My Recent Offers</h3>
                <div className="space-y-4">
                  {[
                    { id: 1, title: 'AC Repair', customer: 'John Doe', status: 'Pending' },
                    { id: 2, title: 'Electrical Wiring', customer: 'Jane Smith', status: 'Accepted' },
                    { id: 3, title: 'Plumbing', customer: 'Mike Johnson', status: 'Completed' },
                  ].map((offer) => (
                    <div key={offer.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition">
                      <div>
                        <p className="font-semibold text-text-black">{offer.title}</p>
                        <p className="text-sm text-text-gray">Customer: {offer.customer}</p>
                      </div>
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          offer.status === 'Accepted'
                            ? 'bg-success bg-opacity-20 text-success'
                            : offer.status === 'Completed'
                            ? 'bg-primary-100 text-primary-600'
                            : 'bg-warning bg-opacity-20 text-warning'
                        }`}
                      >
                        {offer.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
