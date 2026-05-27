import { useState } from 'react';
import { FiUpload, FiX, FiMapPin, FiCrosshair } from 'react-icons/fi';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LocationMap from '../components/LocationMap';
import { saveUserRequest } from '../services/requestService';
import { getAuthUser } from '../services/authService';

const categories = [
  'Electrician',
  'Plumber',
  'AC Repair',
  'Carpenter',
  'Refrigerator Repair',
  'Construction',
  'Painter',
  'Cleaning',
];

export default function PostRequest() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    budget: '',
    locationText: '',
    coordinates: null,
    images: [],
  });

  const [locationStatus, setLocationStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 📍 GET CURRENT LOCATION
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation not supported');
      return;
    }

    setLocationStatus('Fetching location...');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
          );

          const data = await response.json();
          const address = data.address || {};

          const readableLocation = [
            address.road,
            address.suburb,
            address.city || address.town || address.village,
            address.state,
          ]
            .filter(Boolean)
            .join(', ');

          setFormData((prev) => ({
            ...prev,
            locationText:
              readableLocation || 'Unknown location',
            coordinates: {
              latitude,
              longitude,
            },
          }));

          setLocationStatus('Location detected successfully');
        } catch (err) {
          console.log(err);

          setFormData((prev) => ({
            ...prev,
            locationText: 'Coordinates captured',
            coordinates: {
              latitude,
              longitude,
            },
          }));

          setLocationStatus(
            'Address lookup failed, but coordinates saved'
          );
        }
      },
      () => {
        setLocationStatus(
          'Please allow location access'
        );
      }
    );
  };

  // 📸 IMAGE UPLOAD
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...files],
    }));
  };

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  // 🚀 SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    const user = getAuthUser();
    if (!user?.email) {
      alert('Please login before posting a request.');
      return;
    }

    const request = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      category: formData.category,
      budget: formData.budget,
      location: formData.locationText,
      coordinates: formData.coordinates,
      status: 'Active',
      offers: 0,
      timePosted: 'Just now',
      progress: 0,
      createdAt: new Date().toISOString(),
    };

    saveUserRequest(request);
    setFormData({
      title: '',
      description: '',
      category: '',
      budget: '',
      locationText: '',
      coordinates: null,
      images: [],
    });
    setLocationStatus('');
    alert('Request Posted Successfully');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">

      <Navbar />

      {/* HERO */}
      <div className="pt-28 pb-8 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Post Your Service Request
        </h1>

        <p className="mt-3 text-gray-600 max-w-xl mx-auto">
          Get instant offers from nearby electricians, plumbers, and local experts
        </p>
      </div>

      {/* MAIN LAYOUT */}
      <div className="max-w-6xl mx-auto px-4 pb-20 ">
        <div className="grid md:grid-cols-3 gap-6">

          {/* LEFT INFO PANEL */}
          <div className="hidden md:block bg-gradient-to-b max-h-[30rem] from-blue-600 to-indigo-600 text-white rounded-3xl p-6 shadow-xl">
            <h2 className="text-xl font-bold">
              How it works
            </h2>

            <ul className="mt-4 space-y-3 text-sm">
              <li>1. Post your problem</li>
              <li>2. Nearby vendors respond</li>
              <li>3. Compare prices</li>
              <li>4. Choose best offer</li>
            </ul>

            <div className="mt-6 text-xs opacity-80">
              Fast • Local • Affordable
            </div>
          </div>

          {/* FORM */}
          <div className="md:col-span-2 bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border p-8">

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* TITLE */}
              <div>
                <label className="font-semibold">
                  Request Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Fix my ceiling fan"
                  className="w-full mt-2 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="font-semibold">
                  Description
                </label>

                <textarea
                  rows="4"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your issue..."
                  className="w-full mt-2 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />
              </div>

              {/* CATEGORY */}
              <div>
                <label className="font-semibold">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full mt-2 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* BUDGET + LOCATION */}
              <div className="grid md:grid-cols-2 gap-4">

                {/* BUDGET */}
                <div>
                  <label className="font-semibold">
                    Budget (₹)
                  </label>

                  <input
                    type="number"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="500"
                    className="w-full mt-2 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                  />
                </div>

                {/* LOCATION */}
                <div>
                  <label className="font-semibold">
                    Location
                  </label>

                  <div className="relative mt-2">
                    <FiMapPin className="absolute left-4 top-4 text-gray-400" />

                    <input
                      type="text"
                      name="locationText"
                      value={formData.locationText}
                      onChange={handleChange}
                      placeholder="Your location"
                      className="w-full pl-11 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      required
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    className="mt-3 flex items-center gap-2 px-4 py-2 border border-blue-500 text-blue-600 rounded-xl hover:bg-blue-50 transition"
                  >
                    <FiCrosshair />
                    Use Current Location
                  </button>

                  {locationStatus && (
                    <p className="text-sm text-gray-500 mt-2">
                      {locationStatus}
                    </p>
                  )}
                </div>
              </div>

              {/* MAP */}
              {formData.coordinates && (
                <div className="rounded-2xl overflow-hidden border">
                  <LocationMap coords={formData.coordinates} />
                </div>
              )}

              {/* IMAGE UPLOAD */}
              <div>
                <label className="font-semibold">
                  Upload Images
                </label>

                <label className="flex items-center justify-center mt-2 border-2 border-dashed rounded-2xl p-6 cursor-pointer hover:border-blue-500">
                  <div className="flex items-center gap-2 text-gray-500">
                    <FiUpload />
                    Upload Images
                  </div>

                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>

                {/* PREVIEW */}
                {formData.images.length > 0 && (
                  <div className="grid grid-cols-4 gap-3 mt-4">
                    {formData.images.map((img, i) => (
                      <div key={i} className="relative">
                        <img
                          src={URL.createObjectURL(img)}
                          className="h-20 w-full object-cover rounded-xl"
                        />

                        <button
                          type="button"
                          onClick={() => removeImage(i)}
                          className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full"
                        >
                          <FiX size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-2xl font-semibold hover:bg-blue-700 transition hover:scale-[1.02]"
              >
                Post Request
              </button>

            </form>
          </div>
        </div>
      </div>

      <Footer />

    </div>
  );
}