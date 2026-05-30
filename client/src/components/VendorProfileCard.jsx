import { useState, useEffect } from 'react';
import { FiEdit2, FiSave, FiX, FiUpload, FiStar, FiCheckCircle, FiAward } from 'react-icons/fi';
import { toast } from 'react-toastify';

export default function VendorProfileCard({ profile, onProfileUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    businessName: profile?.businessName || '',
    businessDescription: profile?.businessDescription || '',
    services: profile?.services?.join(', ') || '',
    experience: profile?.experience || '',
    responseTime: profile?.responseTime || '',
    certifications: profile?.certifications?.join(', ') || '',
  });
  const [loading, setLoading] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updateData = {
        businessName: formData.businessName,
        businessDescription: formData.businessDescription,
        services: formData.services.split(',').map(s => s.trim()),
        experience: formData.experience,
        responseTime: formData.responseTime,
        certifications: formData.certifications.split(',').map(c => c.trim()),
      };
      
      // Call API to update profile
      toast.success('Profile updated successfully!');
      setIsEditing(false);
      onProfileUpdate?.(updateData);
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files) return;

    setUploadingImages(true);
    try {
      // In a real app, you would upload to cloud storage here
      // For now, just show success
      const imageUrls = Array.from(files).map(file => URL.createObjectURL(file));
      toast.success(`${files.length} image(s) uploaded successfully!`);
      // Call API to save image URLs
    } catch (error) {
      toast.error('Failed to upload images');
    } finally {
      setUploadingImages(false);
    }
  };

  if (!isEditing) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{profile?.businessName || 'Business Name'}</h2>
            <div className="flex items-center mt-2 gap-6">
              <div className="flex items-center">
                <FiStar className="text-yellow-500 mr-1" />
                <span className="font-semibold">{profile?.averageRating || 0}/5</span>
                <span className="text-gray-500 text-sm ml-2">({profile?.totalReviews || 0} reviews)</span>
              </div>
              <div className="flex items-center text-green-600">
                <FiCheckCircle className="mr-1" />
                <span className="font-semibold">{profile?.totalJobsCompleted || 0} jobs completed</span>
              </div>
              {profile?.verificationStatus === 'verified' && (
                <div className="flex items-center text-blue-600">
                  <FiAward className="mr-1" />
                  <span className="font-semibold">Verified</span>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition"
          >
            <FiEdit2 /> Edit Profile
          </button>
        </div>

        {/* Profile Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">About Business</h3>
            <p className="text-gray-700 mb-4">{profile?.businessDescription || 'No description provided'}</p>
            
            <div className="mb-4">
              <p className="font-semibold text-gray-900 mb-2">Services Offered:</p>
              <div className="flex flex-wrap gap-2">
                {profile?.services?.length > 0 ? (
                  profile.services.map((service, idx) => (
                    <span key={idx} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                      {service}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-500">No services listed</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Experience</p>
                <p className="font-semibold text-gray-900">{profile?.experience || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-gray-500">Response Time</p>
                <p className="font-semibold text-gray-900">{profile?.responseTime || 'Not specified'}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Shop Images</h3>
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              {profile?.shopImages?.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {profile.shopImages.map((image, idx) => (
                    <img
                      key={idx}
                      src={image}
                      alt={`Shop ${idx + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No shop images uploaded</p>
              )}
            </div>

            {profile?.certifications?.length > 0 && (
              <div>
                <p className="font-semibold text-gray-900 mb-2">Certifications:</p>
                <ul className="space-y-1">
                  {profile.certifications.map((cert, idx) => (
                    <li key={idx} className="text-gray-700 text-sm flex items-center">
                      <FiAward className="mr-2 text-green-600" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Edit Profile</h2>
        <button
          onClick={() => setIsEditing(false)}
          className="text-gray-500 hover:text-gray-700 text-2xl"
        >
          <FiX />
        </button>
      </div>

      <form onSubmit={handleSaveProfile} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Business Name</label>
          <input
            type="text"
            name="businessName"
            value={formData.businessName}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your business name"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Business Description</label>
          <textarea
            name="businessDescription"
            value={formData.businessDescription}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Tell customers about your business..."
            rows="4"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Services (comma-separated)</label>
          <input
            type="text"
            name="services"
            value={formData.services}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., AC Repair, Installation, Maintenance"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">Experience</label>
            <input
              type="text"
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., 10+ years"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">Response Time</label>
            <input
              type="text"
              name="responseTime"
              value={formData.responseTime}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Within 2 hours"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Certifications (comma-separated)</label>
          <input
            type="text"
            name="certifications"
            value={formData.certifications}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., ISO 9001, HVAC License"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-900 mb-4">Upload Shop Images</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              disabled={uploadingImages}
              className="hidden"
              id="imageUpload"
            />
            <label
              htmlFor="imageUpload"
              className="flex flex-col items-center cursor-pointer"
            >
              <FiUpload className="text-4xl text-gray-400 mb-2" />
              <p className="text-gray-700 font-semibold">Click to upload shop images</p>
              <p className="text-sm text-gray-500">or drag and drop</p>
              {uploadingImages && <p className="text-blue-600 text-sm mt-2">Uploading...</p>}
            </label>
          </div>
        </div>

        <div className="flex gap-4 justify-end pt-4">
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="px-6 py-2 border border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold rounded-lg transition"
          >
            <FiSave /> {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
