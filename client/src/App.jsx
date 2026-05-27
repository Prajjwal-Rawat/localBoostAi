
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/Home';
import PostRequest from './pages/PostRequest';
import BrowseRequests from './pages/BrowseRequests';
import RequestDetails from './pages/RequestDetails';
import UserDashboard from './pages/UserDashboard';
import VendorDashboard from './pages/VendorDashboard';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import DashboardRedirect from './components/DashboardRedirect';
import { ScrollToTop } from './pages/ScrollToTop';

function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <ScrollToTop/>
      <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />

      {/* Auth-only Dashboard Redirect */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardRedirect />
          </ProtectedRoute>
        }
      />

      {/* User Routes */}
      <Route path="/post-request" element={<PostRequest />} />
      <Route path="/browse" element={<BrowseRequests />} />
      <Route path="/request/:id" element={<RequestDetails />} />
      <Route
        path="/dashboard/user"
        element={
          <ProtectedRoute role="user">
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      {/* Vendor Routes */}
      <Route
        path="/dashboard/vendor"
        element={
          <ProtectedRoute role="vendor">
            <VendorDashboard />
          </ProtectedRoute>
        }
      />

      {/* Profile */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
    </Routes>
    </>
  );
}

export default App;
