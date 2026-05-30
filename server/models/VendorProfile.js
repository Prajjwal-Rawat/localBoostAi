import mongoose from 'mongoose';

const vendorProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  businessName: String,
  businessDescription: String,
  shopImages: [String], // Array of image URLs
  services: [String], // List of services offered
  experience: String, // Years of experience
  certifications: [String], // Professional certifications
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  totalReviews: {
    type: Number,
    default: 0,
  },
  totalJobsCompleted: {
    type: Number,
    default: 0,
  },
  responseTime: String, // e.g., "within 2 hours"
  verificationStatus: {
    type: String,
    enum: ['unverified', 'pending', 'verified'],
    default: 'unverified',
  },
  bankDetails: {
    accountNumber: String,
    bankName: String,
    ifscCode: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const VendorProfile = mongoose.model('VendorProfile', vendorProfileSchema);

export default VendorProfile;
