import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiMenu, FiX, FiTool } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import { getAuthUser, isAuthenticated, logout } from '../services/authService';
import LoginModal from './LoginModal';
import SignupModal from './SignupModal';

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-md">
        <FiTool className="text-white" />
      </div>

      <span className="text-xl font-bold text-gray-900">
        FixNest
      </span>
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [signupModalOpen, setSignupModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(isAuthenticated());
  const [user, setUser] = useState(getAuthUser());
  const navigate = useNavigate();
  const location = useLocation();

  const refreshAuth = () => {
    setIsLoggedIn(isAuthenticated());
    setUser(getAuthUser());
  };

  useEffect(() => {
    refreshAuth();
    const handleStorage = () => refreshAuth();
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Check for login query parameter and open login modal
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    if (searchParams.get('login') === 'true' && !isLoggedIn) {
      setLoginModalOpen(true);
      // Clean up the URL
      navigate('/', { replace: true });
    }
  }, [location.search, isLoggedIn, navigate]);

  const handleLogout = () => {
    const userName = user?.fullName || 'User';
    logout();
    setIsOpen(false);
    refreshAuth();
    toast.success(`Goodbye, ${userName}! You have been logged out.`, {
      position: 'top-right',
      autoClose: 3000,
    });
    navigate('/');
  };

  return (
    <>
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/70 border-b border-gray-200">

      <div className="max-w-7xl mx-auto px-4">
        
        <div className="flex justify-between items-center h-20">

          {/* LOGO */}
          <Link to="/">
            <Logo />
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">

            <NavLink
              to="/"
              className={({isActive}) => ` hover:text-blue-600 transition ${isActive ? 'text-blue-600' : 'text-gray-600'}`}
            >
              Home
            </NavLink>

            <NavLink
              to="/browse"
              className={({isActive}) =>`hover:text-blue-600 transition ${isActive ? 'text-blue-600' : 'text-gray-600'}`}
            >
              Browse
            </NavLink>

           <Link to="/#how-it-works" className="text-gray-600 hover:text-blue-600 transition">
            How it works
          </Link>

          </div>

          {/* AUTH BUTTONS */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <NavLink
                  to={`/dashboard/${user?.role || 'user'}`}
                  className="text-gray-600 hover:text-blue-600 transition"
                >
                  Dashboard
                </NavLink>
                <NavLink
                  to="/profile"
                  className="text-gray-600 hover:text-blue-600 transition"
                >
                  Profile
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="text-gray-600 cursor-pointer hover:text-blue-600 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setLoginModalOpen(true)}
                  className="text-gray-600 cursor-pointer hover:text-blue-600 transition"
                >
                  Login
                </button>

                <button
                  onClick={() => setSignupModalOpen(true)}
                  className="bg-blue-600 text-white px-5 cursor-pointer py-2 rounded-xl hover:bg-blue-700 transition shadow-md"
                >
                  Signup
                </button>
              </>
            )}
          </div>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden text-gray-800"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="md:hidden pb-6 space-y-4 text-sm">

            <NavLink to="/" end className={({isActive}) => `block  ${isActive ? 'text-blue-600' : 'text-gray-600'}`}>
              Home
            </NavLink>

            <NavLink to="/browse" className={({isActive}) => `block  ${isActive ? 'text-blue-600' : 'text-gray-600'}`}>
              Browse
            </NavLink>

            <a href="#how-it-works" className="block text-gray-600">
              How it works
            </a>

            {isLoggedIn ? (
              <>
                <NavLink
                  to={`/dashboard/${user?.role || 'user'}`}
                  className="block text-gray-600 text-left w-full"
                >
                  Dashboard
                </NavLink>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="block text-gray-600 hover:text-red-600 text-left w-full"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setLoginModalOpen(true);
                  }}
                  className="block text-gray-600 text-left w-full"
                >
                  Login
                </button>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    setSignupModalOpen(true);
                  }}
                  className="block bg-blue-600 text-white px-4 py-2 rounded-xl text-center w-full"
                >
                  Signup
                </button>
              </>
            )}

          </div>
        )}

      </div>


    </nav>
  {/* Modals */}
  <LoginModal
    isOpen={loginModalOpen}
    onClose={() => setLoginModalOpen(false)}
    onSwitchToSignup={() => {
      setLoginModalOpen(false);
      setSignupModalOpen(true);
    }}
    onAuthSuccess={refreshAuth}
  />

  <SignupModal
    isOpen={signupModalOpen}
    onClose={() => setSignupModalOpen(false)}
    onSwitchToLogin={() => {
      setSignupModalOpen(false);
      setLoginModalOpen(true);
    }}
    onAuthSuccess={refreshAuth}
  />
  </>
  );
}