import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiMapPin, FiDollarSign } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import OfferCard from '../components/OfferCard';

const mockOffers = [
  {
    id: 1,
    vendorName: 'Raj AC Services',
    rating: 4.8,
    reviews: 24,
    price: 3500,
    message: 'Can repair within 2 hours. Have 10+ years experience in AC repair.',
    availability: 'Available within 2 hours',
  },
  {
    id: 2,
    vendorName: 'Cool Masters',
    rating: 4.5,
    reviews: 18,
    price: 4200,
    message: 'Quality repair work guaranteed. Same day service available.',
    availability: 'Available today',
  },
  {
    id: 3,
    vendorName: 'Expert AC Technicians',
    rating: 4.9,
    reviews: 42,
    price: 3800,
    message: 'Using genuine parts. Warranty on repair work included.',
    availability: 'Available within 3-4 hours',
  },
];

export default function RequestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showSendOfferModal, setShowSendOfferModal] = useState(false);

  const mockRequest = {
    id,
    title: 'AC Repair needed urgently',
    category: 'AC Repair',
    budget: '₹3000-5000',
    description:
      'My air conditioning unit is not cooling properly. It has been working for 8 years and started making strange noises. Please help me diagnose and fix the issue. Prefer someone with good experience.',
    location: 'Bangalore, Karnataka',
    postedBy: 'John Doe',
    images: ['🖼️', '🖼️'],
  };

  return (
    <div className="bg-bg-light min-h-screen">
      <Navbar />
      <div className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4">
          {/* Back Button */}
          <button
            onClick={() => navigate('/browse')}
            className="flex items-center gap-2 text-primary-500 hover:text-primary-600 mb-6"
          >
            <FiArrowLeft size={20} />
            Back to Requests
          </button>

          {/* Request Info Card */}
          <div className="bg-white rounded-2xl shadow-md p-8 mb-8">
            <h1 className="text-3xl font-bold text-text-black mb-4">{mockRequest.title}</h1>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl text-primary-500">#</span>
                </div>
                <div>
                  <p className="text-sm text-text-gray">Category</p>
                  <p className="font-semibold text-text-black">{mockRequest.category}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <FiDollarSign size={24} className="text-primary-500" />
                </div>
                <div>
                  <p className="text-sm text-text-gray">Budget</p>
                  <p className="font-semibold text-text-black">{mockRequest.budget}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <FiMapPin size={24} className="text-primary-500" />
                </div>
                <div>
                  <p className="text-sm text-text-gray">Location</p>
                  <p className="font-semibold text-text-black">{mockRequest.location}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-text-black mb-3">Description</h3>
              <p className="text-text-gray leading-relaxed">{mockRequest.description}</p>
            </div>

            {/* Images */}
            {mockRequest.images.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-text-black mb-3">Images</h3>
                <div className="flex gap-4">
                  {mockRequest.images.map((img, idx) => (
                    <div key={idx} className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center text-3xl">
                      {img}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Offers Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-text-black mb-6">
              Offers Received ({mockOffers.length})
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {mockOffers.map((offer) => (
                <OfferCard
                  key={offer.id}
                  offer={offer}
                  onAccept={(offer) => alert(`Accepted offer from ${offer.vendorName}`)}
                  onContact={(offer) => alert(`Contact info: ${offer.vendorName}`)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
