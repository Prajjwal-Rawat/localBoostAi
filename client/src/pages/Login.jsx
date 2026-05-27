import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser } from 'react-icons/fi';
import { login, saveAuth } from '../services/authService';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('user');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    setIsSubmitting(true);

    try {
      const response = await login({
        email: formData.email,
        password: formData.password,
      });

      saveAuth(response);
      toast.success(`Welcome back, ${response.user.fullName}!`, {
        position: 'top-right',
        autoClose: 3000,
      });
      navigate(`/dashboard/${response.user.role}`);
    } catch (error) {
      const errorMsg = error?.response?.data?.message || 'Login failed. Please check your credentials.';
      setStatus(errorMsg);
      toast.error(errorMsg, {
        position: 'top-right',
        autoClose: 3000,
      });
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-blue-50 via-white to-indigo-100 relative overflow-hidden">

      {/* background blur circles */}
      <div className="absolute w-72 h-72 bg-blue-200 rounded-full blur-3xl top-10 left-10 opacity-40"></div>
      <div className="absolute w-72 h-72 bg-indigo-200 rounded-full blur-3xl bottom-10 right-10 opacity-40"></div>

      {/* CARD */}
      <div className="w-full max-w-md relative z-10">

        <div className="bg-white/80 backdrop-blur-xl border border-gray-200 shadow-xl rounded-3xl p-8">

          {/* LOGO */}
          <h1 className="text-3xl font-bold text-center text-blue-600">
            FixNest
          </h1>
          <p className="text-center text-gray-500 mt-1 mb-6">
            Welcome back 👋
          </p>

          {/* ROLE SWITCH */}
          {/* <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
            <button
              onClick={() => setRole('user')}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                role === 'user'
                  ? 'bg-white shadow text-blue-600'
                  : 'text-gray-500'
              }`}
            >
              <FiUser className="inline mr-1" /> User
            </button>

            <button
              onClick={() => setRole('vendor')}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                role === 'vendor'
                  ? 'bg-white shadow text-blue-600'
                  : 'text-gray-500'
              }`}
            >
              🛠 Vendor
            </button>
          </div> */}

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* EMAIL */}
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <div className="relative mt-1">
                <FiMail className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@email.com"
                  className="w-full pl-10 py-3 rounded-xl border focus:ring-2 focus:ring-blue-400 outline-none"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm text-gray-600">Password</label>
              <div className="relative mt-1">
                <FiLock className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border focus:ring-2 focus:ring-blue-400 outline-none"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-400"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {status && (
              <div className="rounded-lg bg-red-50 text-red-700 px-4 py-3 text-sm mb-3">
                {status}
              </div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition transform hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* FOOTER */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Don’t have an account?{' '}
            <Link to="/signup" className="text-blue-600 font-semibold">
              Sign up
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}