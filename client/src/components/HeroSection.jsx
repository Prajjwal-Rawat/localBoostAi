import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

import {
  FiTool,
  FiDroplet,
  FiWind,
  FiHome,
  FiBox,
  FiBriefcase,
  FiShoppingCart,
  FiZap,
} from 'react-icons/fi';

const categories = [
  { id: 1, name: 'Electrician', icon: FiZap },
  { id: 2, name: 'Plumber', icon: FiDroplet },
  { id: 3, name: 'AC Repair', icon: FiWind },
  { id: 4, name: 'Carpenter', icon: FiTool },
  { id: 5, name: 'Refrigerator Repair', icon: FiBox },
  { id: 6, name: 'Construction', icon: FiBriefcase },
  { id: 7, name: 'Painter', icon: FiShoppingCart },
  { id: 8, name: 'Cleaning', icon: FiHome },
];

export default function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      '.hero-text',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.15 }
    );

    gsap.fromTo(
      '.hero-card',
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.8, delay: 0.3, stagger: 0.05 }
    );

    // Mouse Parallax
    const move = (e) => {
      gsap.to('.floating-icon', {
        x: (e.clientX - window.innerWidth / 2) * 0.015,
        y: (e.clientY - window.innerHeight / 2) * 0.015,
        duration: 1,
      });
    };

    window.addEventListener('mousemove', move);

    return () => {
      window.removeEventListener('mousemove', move);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative pt-15 pb-20 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:60px_60px] opacity-20"></div>

      {/* Floating blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute top-40 -right-20 w-72 h-72 bg-indigo-200 rounded-full blur-3xl opacity-40 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">

        {/* HERO */}
        <div className="grid md:grid-cols-2 gap-14 items-center mb-20">

          {/* LEFT */}
          <div>

            {/* Badge */}
            <div className="hero-text inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              🚀 India's Fast Growing Service Platform
            </div>

            {/* Heading */}
            <h1 className="hero-text text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Trusted Local <br />

              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Repair Experts
              </span>

              <br />

              <span className="hover:text-yellow-500 transition-all duration-300">
                at Your Doorstep
              </span>
            </h1>

            {/* Description */}
            <p className="hero-text text-lg text-gray-600 mt-6 max-w-xl leading-relaxed">
              Post your issue and get instant quotes from nearby verified
              electricians, plumbers, AC technicians and trusted repair experts.
            </p>

            {/* Search Bar */}
            <div className="hero-text mt-8 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-3 max-w-xl border border-gray-100">

              <input
                type="text"
                placeholder="Search services like AC Repair, Plumber..."
                className="flex-1 outline-none px-3 py-2 text-gray-700"
              />

              <button className="bg-blue-600 text-white px-5 py-3 rounded-xl font-medium hover:bg-blue-700 transition">
                Search
              </button>

            </div>

            {/* Steps */}
            <div className="hero-text flex gap-6 mt-6 text-sm text-gray-600 flex-wrap">

              <span>1️⃣ Post Request</span>
              <span>2️⃣ Get Quotes</span>
              <span>3️⃣ Hire Expert</span>

            </div>

            {/* CTA */}
            <div className="hero-text flex flex-wrap gap-4 mt-8">

              <Link
                to="/post-request"
                className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:bg-blue-700 transition transform hover:scale-[1.02]"
              >
                Post Your Requirement
              </Link>

              <Link
                to="/browse"
                className="bg-white border px-8 py-4 rounded-2xl font-semibold hover:bg-gray-50 transition"
              >
                Browse Requests
              </Link>

            </div>

            {/* Avatars */}
            <div className="hero-text flex items-center gap-4 mt-10">

              <div className="flex -space-x-3">
                <img
                  src="https://i.pravatar.cc/100?img=1"
                  alt=""
                  className="w-11 h-11 rounded-full border-2 border-white"
                />
                <img
                  src="https://i.pravatar.cc/100?img=2"
                  alt=""
                  className="w-11 h-11 rounded-full border-2 border-white"
                />
                <img
                  src="https://i.pravatar.cc/100?img=3"
                  alt=""
                  className="w-11 h-11 rounded-full border-2 border-white"
                />
                <img
                  src="https://i.pravatar.cc/100?img=4"
                  alt=""
                  className="w-11 h-11 rounded-full border-2 border-white"
                />
              </div>

              <p className="text-sm text-gray-600">
                Trusted by <span className="font-semibold">12,000+</span> homeowners
              </p>

            </div>

            {/* Stats */}
            <div className="hero-text flex gap-10 mt-10 flex-wrap">

              <div>
                <h3 className="text-3xl font-bold text-gray-900">10K+</h3>
                <p className="text-gray-500 text-sm mt-1">Requests Posted</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-900">5K+</h3>
                <p className="text-gray-500 text-sm mt-1">Verified Experts</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-900">4.9★</h3>
                <p className="text-gray-500 text-sm mt-1">Average Rating</p>
              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className="hidden md:flex justify-center relative">

            <div className="relative w-[420px] h-[420px] bg-white rounded-[40px] shadow-2xl overflow-hidden border border-white/50">

              {/* Image */}
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80"
                alt="Repair Service"
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20"></div>

              {/* Floating icons */}
              <div className="floating-icon absolute top-10 left-10 text-yellow-400 text-4xl animate-bounce">
                ⚡
              </div>

              <div className="floating-icon absolute bottom-10 right-10 text-blue-400 text-4xl animate-bounce">
                🔧
              </div>

              {/* Review Card */}
              <div className="absolute top-6 right-6 bg-white shadow-xl rounded-2xl px-5 py-4 backdrop-blur-lg">
                <p className="text-sm font-semibold">⭐ 4.9 Ratings</p>
                <p className="text-xs text-gray-500 mt-1">
                  Trusted by thousands
                </p>
              </div>

              {/* Expert Card */}
              <div className="absolute bottom-6 left-6 bg-white shadow-xl rounded-2xl px-5 py-4 backdrop-blur-lg">
                <p className="text-sm font-semibold">500+ Experts</p>
                <p className="text-xs text-gray-500 mt-1">
                  Available Nearby
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* CATEGORIES */}
        <div className="bg-white/80 backdrop-blur-xl border border-white/40 rounded-3xl shadow-2xl p-10">

          <div className="flex items-center justify-between mb-10 flex-wrap gap-4">

            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Popular Services Near You
              </h2>

              <p className="text-gray-500 mt-2">
                Explore top-rated repair & maintenance services
              </p>
            </div>

            <Link
              to="/services"
              className="text-blue-600 font-semibold hover:text-blue-700"
            >
              View All →
            </Link>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.id}
                  className="hero-card group cursor-pointer p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:border-blue-200"
                >
                  <div className="flex flex-col items-center gap-4">

                    <div className="p-4 rounded-2xl bg-blue-50 group-hover:bg-blue-100 transition">
                      <Icon
                        size={30}
                        className="text-blue-600"
                      />
                    </div>

                    <span className="font-semibold text-gray-800 text-center">
                      {category.name}
                    </span>

                  </div>
                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}