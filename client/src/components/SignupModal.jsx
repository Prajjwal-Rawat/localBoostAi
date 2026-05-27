import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiX, FiPhone } from 'react-icons/fi';
import { signup, saveAuth } from '../services/authService';

export default function SignupModal({ isOpen, onClose, onSwitchToLogin, onAuthSuccess }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [role, setRole] = useState('user');
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        contactNumber: '',
        alternateContactNumber: '',
    });
    const [status, setStatus] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setStatus('Passwords do not match');
            return;
        }

        setIsSubmitting(true);
        setStatus('');

        try {
            const signupPayload = {
                fullName: formData.fullName,
                email: formData.email,
                password: formData.password,
                role,
            };
            if (role === 'vendor') {
                signupPayload.contactNumber = formData.contactNumber;
                signupPayload.alternateContactNumber = formData.alternateContactNumber;
            }
            const response = await signup(signupPayload);
            saveAuth(response);
            toast.success(`Account created successfully, ${response.user.fullName}!`, {
                position: 'top-right',
                autoClose: 3000,
            });
            if (onAuthSuccess) onAuthSuccess();
            setFormData({ fullName: '', email: '', password: '', confirmPassword: '', contactNumber: '', alternateContactNumber: '' });
            setRole('user');
            onClose();
            navigate(`/dashboard/${response.user.role}`);
        } catch (error) {
            const errorMsg = error?.response?.data?.message || 'Signup failed. Please try again.';
            setStatus(errorMsg);
            toast.error(errorMsg, {
                position: 'top-right',
                autoClose: 3000,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/10 backdrop-blur-md"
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
                        className="absolute top-4 cursor-pointer right-4 text-gray-400 hover:text-gray-600"
                    >
                        <FiX size={24} />
                    </button>

                    {/* Logo */}
                    <h1 className="text-3xl font-bold text-center text-blue-600 mb-2">
                        FixNest
                    </h1>
                    <p className="text-center text-gray-500 mb-6">Create Your Account</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Full Name Input */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Full Name
                            </label>
                            <div className="relative">
                                <FiUser className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email Input */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <FiMail className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your@email.com"
                                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <FiLock className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3.5 text-gray-400"
                                >
                                    {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password Input */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <FiLock className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-4 top-3.5 text-gray-400"
                                >
                                    {showConfirmPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Role Selection */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                                I am a
                            </label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="role"
                                        value="user"
                                        checked={role === 'user'}
                                        onChange={(e) => setRole(e.target.value)}
                                        className="w-4 h-4 text-blue-500 cursor-pointer"
                                    />
                                    <span className="text-gray-700">User</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="role"
                                        value="vendor"
                                        checked={role === 'vendor'}
                                        onChange={(e) => setRole(e.target.value)}
                                        className="w-4 h-4 text-blue-500 cursor-pointer"
                                    />
                                    <span className="text-gray-700">Vendor</span>
                                </label>
                            </div>
                        </div>

                        {/* Contact Number - Vendor Only */}
                        {role === 'vendor' && (
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Contact Number <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <FiPhone className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                    <input
                                        type="tel"
                                        name="contactNumber"
                                        value={formData.contactNumber}
                                        onChange={handleChange}
                                        placeholder="+91 98765 43210"
                                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        required={role === 'vendor'}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Alternate Contact Number - Vendor Only */}
                        {role === 'vendor' && (
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Alternate Contact Number <span className="text-gray-400 text-xs">(Optional)</span>
                                </label>
                                <div className="relative">
                                    <FiPhone className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                    <input
                                        type="tel"
                                        name="alternateContactNumber"
                                        value={formData.alternateContactNumber}
                                        onChange={handleChange}
                                        placeholder="+91 98765 43210 (Optional)"
                                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                            </div>
                        )}

                        {status && (
                            <div className="rounded-lg bg-red-50 text-red-700 px-4 py-3 text-sm mb-3">
                                {status}
                            </div>
                        )}

                        {/* Signup Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full cursor-pointer bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Creating account...' : 'Create Account'}
                        </button>
                    </form>

                    {/* Login Redirect */}
                    <div className="text-center mt-6">
                        <p className="text-gray-500">
                            Already have an account?{' '}
                            <button
                                onClick={() => {
                                    onClose();
                                    onSwitchToLogin();
                                }}
                                className="text-blue-600 cursor-pointer font-semibold hover:underline"
                            >
                                Login
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}