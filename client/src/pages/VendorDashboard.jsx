import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FiLogOut,
  FiMenu,
  FiX,
  FiBriefcase,
  FiMessageSquare,
  FiUser,
  FiTrendingUp,
  FiCheckCircle,
  FiClock,
  FiStar,
  FiAward,
  FiBell,
} from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VendorRequestCard from '../components/VendorRequestCard';
import VendorProfileCard from '../components/VendorProfileCard';
import VendorMessagesPanel from '../components/VendorMessagesPanel';
import { getAuthUser, logout } from '../services/authService';
import {
  getOpenRequests,
  getVendorBids,
  getVendorMessages,
  sendMessage,
  getVendorProfile,
  updateVendorProfile,
  getVendorStats,
} from '../services/vendorService';

export default function VendorDashboard() {
  const navigate = useNavigate();
  const user = getAuthUser();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('browse');
  
  // State management
  const [stats, setStats] = useState(null);
  const [openRequests, setOpenRequests] = useState([]);
  const [vendorBids, setVendorBids] = useState([]);
  const [messages, setMessages] = useState([]);
  const [vendorProfile, setVendorProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showMessagesPanel, setShowMessagesPanel] = useState(false);

  const vendorName = user?.fullName || user?.email || 'Vendor';

  // Fetch all vendor data
  useEffect(() => {
    const fetchVendorData = async () => {
      try {
        setLoading(true);
        const [statsData, requestsData, bidsData, messagesData, profileData] = await Promise.all([
          getVendorStats(),
          getOpenRequests(),
          getVendorBids(),
          getVendorMessages(),
          getVendorProfile(),
        ]);

        setStats(statsData);
        setOpenRequests(requestsData || []);
        setVendorBids(bidsData || []);
        setMessages(messagesData || []);
        setVendorProfile(profileData);
      } catch (error) {
        console.error('Error fetching vendor data:', error);
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchVendorData();
  }, []);

  const handleLogout = () => {
    logout();
    toast.success(`Goodbye, ${vendorName}! You have been logged out.`);
    navigate('/');
  };

  const handleBidSubmitted = () => {
    // Refresh bids and requests
    getVendorBids().then(data => setVendorBids(data));
    getOpenRequests().then(data => setOpenRequests(data));
  };

  const handleSendMessage = async (receiverId, requestId, content) => {
    try {
      await sendMessage(receiverId, requestId, content);
      const updated = await getVendorMessages();
      setMessages(updated);
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  const handleProfileUpdate = async (updateData) => {
    try {
      const updated = await updateVendorProfile(updateData);
      setVendorProfile(updated.profile);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const unreadMessages = messages?.filter(m => !m.read).length || 0;

  const navItems = [
    { id: 'browse', label: 'Browse Requests', icon: <FiBriefcase size={20} /> },
    { id: 'my-bids', label: 'My Bids', icon: <FiTrendingUp size={20} /> },
    { id: 'messages', label: 'Messages', icon: <FiMessageSquare size={20} />, badge: unreadMessages },
    { id: 'profile', label: 'My Profile', icon: <FiUser size={20} /> },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⏳</div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <div
          className={`${
            sidebarOpen ? 'w-64' : 'w-0'
          } bg-gray-900 text-white transition-all duration-300 overflow-hidden`}
        >
          <div className="p-6">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-green-500 rounded-full flex items-center justify-center text-lg font-bold">
                {vendorName.charAt(0).toUpperCase()}
              </div>
              <div className="ml-4">
                <p className="font-bold text-white">{vendorName}</p>
                <p className="text-sm text-gray-400">Vendor Account</p>
              </div>
            </div>

            <nav className="space-y-2">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id === 'messages') {
                      setShowMessagesPanel(true);
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    activeTab === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                  {item.badge > 0 && (
                    <span className="ml-auto bg-red-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>

            <button
              onClick={handleLogout}
              className="w-full mt-8 flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-red-600 hover:text-white rounded-lg transition"
            >
              <FiLogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Toggle Sidebar Button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-4 text-gray-700 hover:bg-gray-200 rounded-lg"
          >
            {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          {/* Dashboard Stats */}
          <div className="p-8">
            {stats && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
                <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Rating</p>
                      <p className="text-3xl font-bold text-gray-900">{stats.rating || 0}</p>
                      <p className="text-xs text-gray-500">/{stats.totalReviews} reviews</p>
                    </div>
                    <FiStar className="text-4xl text-yellow-500" />
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Jobs Completed</p>
                      <p className="text-3xl font-bold text-gray-900">{stats.totalJobsCompleted}</p>
                    </div>
                    <FiCheckCircle className="text-4xl text-green-500" />
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Total Bids</p>
                      <p className="text-3xl font-bold text-gray-900">{stats.totalBids}</p>
                    </div>
                    <FiBriefcase className="text-4xl text-blue-500" />
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Bids Accepted</p>
                      <p className="text-3xl font-bold text-gray-900">{stats.acceptedBids}</p>
                    </div>
                    <FiAward className="text-4xl text-purple-500" />
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">New Messages</p>
                      <p className="text-3xl font-bold text-gray-900">{unreadMessages}</p>
                    </div>
                    <FiBell className="text-4xl text-red-500" />
                  </div>
                </div>
              </div>
            )}

            {/* Tab Content */}
            {activeTab === 'browse' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Service Requests</h2>
                {openRequests.length > 0 ? (
                  <div className="space-y-4">
                    {openRequests.map(request => (
                      <VendorRequestCard
                        key={request._id}
                        request={request}
                        onBidSubmitted={handleBidSubmitted}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-lg shadow p-12 text-center">
                    <FiBriefcase className="mx-auto text-6xl text-gray-300 mb-4" />
                    <p className="text-gray-600 text-lg">No open requests available right now</p>
                    <p className="text-gray-500 text-sm mt-2">Check back later for new opportunities</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'my-bids' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Submitted Bids</h2>
                {vendorBids.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {vendorBids.map(request => {
                      const myBid = request.bids[0];
                      const bidStatus = myBid?.status || 'pending';
                      
                      return (
                        <div key={request._id} className="bg-white rounded-lg shadow p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-gray-900">{request.title}</h3>
                              <p className="text-sm text-gray-600">{request.category}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              bidStatus === 'accepted' ? 'bg-green-100 text-green-800' :
                              bidStatus === 'rejected' ? 'bg-red-100 text-red-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {bidStatus === 'accepted' ? '✓ Accepted' : 
                               bidStatus === 'rejected' ? '✗ Rejected' : 
                               '⏳ Pending'}
                            </span>
                          </div>

                          <p className="text-gray-700 text-sm mb-4">{request.description}</p>

                          <div className="grid grid-cols-2 gap-3 mb-4">
                            <div className="bg-gray-50 p-3 rounded">
                              <p className="text-xs text-gray-600">Your Bid</p>
                              <p className="text-xl font-bold text-green-600">₹{myBid?.bidAmount}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded">
                              <p className="text-xs text-gray-600">Est. Days</p>
                              <p className="text-xl font-bold text-blue-600">{myBid?.estimatedDays}</p>
                            </div>
                          </div>

                          {myBid?.description && (
                            <div className="mb-4 p-3 bg-blue-50 rounded text-sm text-gray-700">
                              <p className="font-semibold mb-1">Your Message:</p>
                              {myBid.description}
                            </div>
                          )}

                          <div className="text-xs text-gray-500">
                            Total bids on this request: {request.bids?.length || 0}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white rounded-lg shadow p-12 text-center">
                    <FiTrendingUp className="mx-auto text-6xl text-gray-300 mb-4" />
                    <p className="text-gray-600 text-lg">You haven't submitted any bids yet</p>
                    <p className="text-gray-500 text-sm mt-2">Browse requests and submit your first bid</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'messages' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Communications</h2>
                <VendorMessagesPanel
                  messages={messages}
                  onSendMessage={handleSendMessage}
                  onClose={() => setShowMessagesPanel(false)}
                />
              </div>
            )}

            {activeTab === 'profile' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Vendor Profile</h2>
                <VendorProfileCard
                  profile={vendorProfile}
                  onProfileUpdate={handleProfileUpdate}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
//       <div
//         className={`fixed lg:static w-64 bg-white shadow-lg h-screen overflow-y-auto transition-transform lg:translate-x-0 z-40 ${
//           sidebarOpen ? 'translate-x-0' : '-translate-x-full'
//         }`}
//       >
//         <div className="p-6">
//           <h1 className="text-2xl font-bold text-primary-500 mb-8">LocalBoost AI</h1>

//           <nav className="space-y-2">
//             <button className="w-full text-left px-4 py-3 rounded-lg bg-primary-100 text-primary-600 font-semibold">
//               Dashboard
//             </button>
//             <button className="w-full text-left px-4 py-3 rounded-lg text-text-gray hover:bg-gray-100">
//               Browse Requests
//             </button>
//             <button className="w-full text-left px-4 py-3 rounded-lg text-text-gray hover:bg-gray-100">
//               My Offers
//             </button>
//             <button className="w-full text-left px-4 py-3 rounded-lg text-text-gray hover:bg-gray-100">
//               Profile
//             </button>
//             <button className="w-full text-left px-4 py-3 rounded-lg text-text-gray hover:bg-gray-100 flex items-center gap-2">
//               <FiLogOut size={18} />
//               Logout
//             </button>
//           </nav>
//         </div>
//       </div>

//       {/* Overlay */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-30"
//           onClick={() => setSidebarOpen(false)}
//         ></div>
//       )}

//       {/* Main Content */}
//       <div className="flex-1">
//         {/* Top Bar */}
//         <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between lg:hidden">
//           <h1 className="text-xl font-bold text-text-black">Dashboard</h1>
//           <button onClick={() => setSidebarOpen(!sidebarOpen)}>
//             {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
//           </button>
//         </div>

//         <div className="p-6 lg:p-8">
//           {/* Header */}
//           <div className="mb-8">
//             <h1 className="text-4xl font-bold text-text-black">Welcome, Vendor! 👋</h1>
//             <p className="text-text-gray mt-2">Manage your offers and grow your business</p>
//           </div>

//           {/* Stats Grid */}
//           <div className="grid md:grid-cols-3 gap-6 mb-8">
//             {mockStats.map((stat, idx) => (
//               <div key={idx} className="bg-white rounded-xl shadow-md p-6">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-text-gray text-sm mb-1">{stat.label}</p>
//                     <p className="text-3xl font-bold text-primary-500">{stat.value}</p>
//                   </div>
//                   <div className="text-4xl">{stat.icon}</div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Tabs */}
//           <div className="bg-white rounded-xl shadow-md p-6">
//             <div className="flex gap-4 border-b border-gray-200 mb-6">
//               <button
//                 onClick={() => setActiveTab('nearby')}
//                 className={`py-3 px-4 font-semibold border-b-2 transition ${
//                   activeTab === 'nearby'
//                     ? 'border-primary-500 text-primary-500'
//                     : 'border-transparent text-text-gray hover:text-text-black'
//                 }`}
//               >
//                 Requests Nearby
//               </button>
//               <button
//                 onClick={() => setActiveTab('offers')}
//                 className={`py-3 px-4 font-semibold border-b-2 transition ${
//                   activeTab === 'offers'
//                     ? 'border-primary-500 text-primary-500'
//                     : 'border-transparent text-text-gray hover:text-text-black'
//                 }`}
//               >
//                 My Offers
//               </button>
//             </div>

//             {/* Content */}
//             {activeTab === 'nearby' && (
//               <div>
//                 <h3 className="text-xl font-bold text-text-black mb-6">Recent Requests Nearby</h3>
//                 <div className="grid md:grid-cols-2 gap-6">
//                   {mockRequests.map((request) => (
//                     <RequestCard key={request.id} request={request} />
//                   ))}
//                 </div>
//               </div>
//             )}

//             {activeTab === 'offers' && (
//               <div>
//                 <h3 className="text-xl font-bold text-text-black mb-6">My Recent Offers</h3>
//                 <div className="space-y-4">
//                   {[
//                     { id: 1, title: 'AC Repair', customer: 'John Doe', status: 'Pending' },
//                     { id: 2, title: 'Electrical Wiring', customer: 'Jane Smith', status: 'Accepted' },
//                     { id: 3, title: 'Plumbing', customer: 'Mike Johnson', status: 'Completed' },
//                   ].map((offer) => (
//                     <div key={offer.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition">
//                       <div>
//                         <p className="font-semibold text-text-black">{offer.title}</p>
//                         <p className="text-sm text-text-gray">Customer: {offer.customer}</p>
//                       </div>
//                       <span
//                         className={`px-4 py-2 rounded-full text-sm font-semibold ${
//                           offer.status === 'Accepted'
//                             ? 'bg-success bg-opacity-20 text-success'
//                             : offer.status === 'Completed'
//                             ? 'bg-primary-100 text-primary-600'
//                             : 'bg-warning bg-opacity-20 text-warning'
//                         }`}
//                       >
//                         {offer.status}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
