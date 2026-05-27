import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import {
  FiLogOut,
  FiMenu,
  FiX,
  FiHome,
  FiFileText,
  FiPlusCircle,
  FiUser,
  FiClock,
  FiCheckCircle,
  FiShield,
} from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getAuthUser, logout } from '../services/authService';
import {
  getActiveRequests,
  getCompletedRequests,
  markRequestCompleted,
} from '../services/requestService';

const quickActions = [
  {
    title: 'Post a Request',
    description: 'Share your issue and get fast quotes from local vendors.',
    link: '/post-request',
    icon: <FiPlusCircle size={20} />,
  },
  {
    title: 'Browse Your Requests',
    description: 'Track progress and complete jobs in your request feed.',
    link: '/browse',
    icon: <FiShield size={20} />,
  },
  {
    title: 'View Profile',
    description: 'Manage your account and preferences.',
    link: '/profile',
    icon: <FiUser size={20} />,
  },
];

export default function UserDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeRequests, setActiveRequests] = useState([]);
  const [completedRequests, setCompletedRequests] = useState([]);
  const navigate = useNavigate();
  const user = getAuthUser();
  const userName = user?.fullName || user?.email || 'User';

  useEffect(() => {
    setActiveRequests(getActiveRequests());
    setCompletedRequests(getCompletedRequests());
  }, []);
  

  const dashboardStats = [
    { label: 'Requests Posted', value: activeRequests.length + completedRequests.length, caption: 'Total service issues you shared' },
    { label: 'Active Requests', value: activeRequests.length, caption: 'Currently receiving vendor offers' },
    { label: 'Completed', value: completedRequests.length, caption: 'Jobs successfully finished' },
  ];

  const handleMarkCompleted = (id) => {
    const updated = markRequestCompleted(id);
    setActiveRequests(updated.filter((request) => request.status !== 'Completed'));
    setCompletedRequests(updated.filter((request) => request.status === 'Completed'));
  };

  const handleLogout = () => {
    const userName = user?.fullName || 'User';
    logout();
    toast.success(`Goodbye, ${userName}! You have been logged out.`, {
      position: 'top-right',
      autoClose: 3000,
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed lg:static left-0 top-0 w-72 bg-white border-r border-slate-200
          h-full lg:h-auto overflow-y-auto z-50
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        >
        <div className="p-6">
          <div className="mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-3xl bg-blue-600 text-white shadow-lg mb-4">
              <FiHome size={24} />
            </div>
            <h2 className="text-2xl font-semibold text-slate-900">Welcome, {userName}</h2>
            <p className="mt-2 text-sm text-slate-500">Smart service requests, faster responses.</p>
          </div>

          <nav className="space-y-2">
            <Link
              to="/dashboard/user"
              className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-100 text-slate-900 font-semibold shadow-sm"
            >
              <FiFileText size={18} />
              Dashboard
            </Link>
            <Link
              to="/post-request"
              className="flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-700 hover:bg-slate-100 transition"
            >
              <FiPlusCircle size={18} />
              Post Request
            </Link>
            <Link
              to="/browse"
              className="flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-700 hover:bg-slate-100 transition"
            >
              <FiShield size={18} />
              Your Requests
            </Link>
            <Link
              to="/profile"
              className="flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-700 hover:bg-slate-100 transition"
            >
              <FiUser size={18} />
              Profile
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-700 hover:bg-red-600 cursor-pointer hover:text-white transition"
            >
              <FiLogOut size={18} />
              Logout
            </button>
          </nav>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm lg:hidden z-40 transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 pt-20 lg:pt-24 pb-16">
        <div className="bg-white border-b border-slate-200 px-6 py-4 lg:hidden flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Dashboard</p>
            <h1 className="text-xl font-semibold text-slate-900">Hello, {userName}</h1>
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-700">
            {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        <div className="px-6 py-8 lg:px-10">
          <section className="rounded-4xl bg-linear-to-r from-slate-900 via-blue-700 to-cyan-600 text-white p-8 shadow-2xl mb-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-200">Hello {userName},</p>
                <h2 className="mt-3 text-4xl font-bold leading-tight">Your home services hub is ready.</h2>
                <p className="mt-4 max-w-xl text-slate-200/90">
                  Track requests, compare offers, and close jobs faster with personalized local support.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-3xl bg-white/10 p-6 backdrop-blur-md border border-white/10">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-200">Next step</p>
                  <h3 className="mt-3 text-xl font-semibold">Post a new request</h3>
                  <p className="mt-2 text-sm text-slate-200/90">Get live vendor bids for your next home repair.</p>
                  <Link
                    to="/post-request"
                    className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 mt-4 hover:bg-slate-100 transition"
                  >
                    Post Request
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.5fr,0.8fr] mb-8">
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
              {dashboardStats.map((stat) => (
                <article key={stat.label} className="rounded-3xl bg-white p-6 shadow-lg border border-slate-200">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
                      <p className="mt-3 text-4xl font-bold text-slate-900">{stat.value}</p>
                    </div>
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-blue-100 text-blue-600 text-2xl">
                      {stat.label === 'Requests Posted' ? '📋' : stat.label === 'Active Requests' ? '⚡' : '✅'}
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-500">{stat.caption}</p>
                </article>
              ))}
            </div>

            <aside className="rounded-3xl bg-white p-6 shadow-lg border border-slate-200">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Quick Actions</p>
                  <h3 className="mt-2 text-2xl font-semibold text-slate-900">Launch your next task</h3>
                </div>
                <FiCheckCircle size={30} className="text-blue-600" />
              </div>

              <div className="mt-6 space-y-4">
                {quickActions.map((action) => (
                  <Link
                    key={action.title}
                    to={action.link}
                    className="group block rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex items-center gap-3 text-slate-900">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500 text-white">
                        {action.icon}
                      </span>
                      <div>
                        <p className="font-semibold">{action.title}</p>
                        <p className="text-sm text-slate-500">{action.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </aside>
          </section>

          <section className="grid gap-6 lg:grid-cols-3">
            <article className="rounded-3xl bg-white p-6 shadow-lg border border-slate-200 lg:col-span-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Active Requests</p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-900">Your current service requests</h3>
                </div>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-600">Live updates</span>
              </div>

              <div className="mt-6 space-y-4">
                {activeRequests.length > 0 ? (
                  activeRequests.map((req) => (
                    <div key={req.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h4 className="text-lg font-semibold text-slate-900">{req.title}</h4>
                          <p className="mt-2 text-sm text-slate-500">{req.category}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`rounded-full px-3 py-1 text-sm font-semibold ${
                            req.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-slate-200 text-slate-600'
                          }`}>
                            {req.status}
                          </span>
                          <span className="text-sm text-slate-500">{req.date}</span>
                        </div>
                      </div>

                      <div className="mt-4 space-y-4">
                        <div className="flex items-center justify-between text-sm text-slate-500">
                          <span>{req.offers} offers received</span>
                          <span>{req.progress}% complete</span>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full rounded-full bg-blue-600" style={{ width: `${req.progress}%` }} />
                        </div>
                        <button
                          type="button"
                          onClick={() => handleMarkCompleted(req.id)}
                          className="inline-flex items-center justify-center rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
                        >
                          Mark Completed
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                    <p className="text-sm text-slate-500">No active requests yet.</p>
                    <Link
                      to="/post-request"
                      className="mt-4 inline-flex rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
                    >
                      Post Your First Request
                    </Link>
                  </div>
                )}
              </div>
            </article>

            <aside className="rounded-3xl bg-white p-6 shadow-lg border border-slate-200">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Trust & safety</p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900">Verified vendors only</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                All bids are checked by our team so you can choose a trusted professional with confidence.
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">Fast responses</p>
                  <p className="text-sm text-slate-500">Get offers within minutes after posting.</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">Secure quotes</p>
                  <p className="text-sm text-slate-500">Transparent pricing from local professionals.</p>
                </div>
              </div>
            </aside>

            <article className="rounded-3xl bg-white p-6 shadow-lg border border-slate-200 lg:col-span-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Completed History</p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-900">Finished requests</h3>
                </div>
                <FiClock size={30} className="text-blue-600" />
              </div>

              <div className="mt-6 space-y-4">
                {completedRequests.length > 0 ? (
                  completedRequests.map((req) => (
                    <div key={req.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h4 className="text-lg font-semibold text-slate-900">{req.title}</h4>
                          <p className="mt-2 text-sm text-slate-500">{req.category}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Completed</span>
                          <span className="text-sm text-slate-500">{req.date}</span>
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-slate-500">{req.details}</p>
                    </div>
                  ))
                ) : (
                  <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                    <p className="text-sm text-slate-500">No completed requests yet. Completed jobs will appear here.</p>
                  </div>
                )}
              </div>
            </article>
          </section>
        </div>
      </main>
      </div>
      <Footer />
    </div>
  );
}
