import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiX } from 'react-icons/fi';
import { login, saveAuth } from '../services/authService';

export default function LoginModal({ isOpen, onClose, onSwitchToSignup, onAuthSuccess }) {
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
            if (onAuthSuccess) onAuthSuccess();
            setFormData({ email: '', password: '' });
            setRole('user');
            onClose();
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

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-999 flex items-center justify-center p-4 bg-black/10 backdrop-blur-md"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-8">
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 cursor-pointer text-gray-400 hover:text-gray-600"
                    >
                        <FiX size={24} />
                    </button>

                    {/* LOGO */}
                    <h1 className="text-3xl font-bold text-center text-blue-600 mb-2">
                        FixNest
                    </h1>
                    <p className="text-center text-gray-500 mb-6">
                        Welcome back 👋
                    </p>

                    {/* ROLE SWITCH */}
                    {/* <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
                        <button
                            onClick={() => setRole('user')}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${role === 'user'
                                    ? 'bg-white shadow text-blue-600'
                                    : 'text-gray-500'
                                }`}
                        >
                            <FiUser className="inline mr-1" /> User
                        </button>

                        <button
                            onClick={() => setRole('vendor')}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${role === 'vendor'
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
                            className="w-full cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition transform hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Logging in...' : 'Login'}
                        </button>
                    </form>

                    {/* FOOTER */}
                    <p className="text-center text-sm text-gray-500 mt-6">
                        Don't have an account?{' '}
                        <button
                            onClick={() => {
                                onClose();
                                onSwitchToSignup();
                            }}
                            className="text-blue-600 cursor-pointer font-semibold hover:underline"
                        >
                            Sign up
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}