import express from 'express';
import {
  getOpenRequests,
  getVendorBids,
  submitBid,
  updateBid,
  getCompetitorBids,
  acceptBid,
  getVendorMessages,
  sendMessage,
  getVendorProfile,
  updateVendorProfile,
  uploadShopImages,
  getVendorStats,
} from '../controllers/requestController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes (for getting open requests)
router.get('/requests/open', getOpenRequests);

// Protected routes (require authentication)
router.use(authMiddleware);

// Request & Bid routes
router.get('/vendor/bids', getVendorBids); // Get vendor's bids
router.post('/vendor/bid', submitBid); // Submit a bid
router.put('/vendor/bid', updateBid); // Update bid price
router.get('/requests/:requestId/competitor-bids', getCompetitorBids); // Get other vendors' bids
router.post('/requests/accept-bid', acceptBid); // Accept a bid

// Message routes
router.get('/vendor/messages', getVendorMessages); // Get incoming messages
router.post('/messages', sendMessage); // Send a message

// Vendor profile routes
router.get('/vendor/profile', getVendorProfile); // Get vendor profile
router.put('/vendor/profile', updateVendorProfile); // Update vendor profile
router.post('/vendor/shop-images', uploadShopImages); // Upload shop images

// Vendor stats
router.get('/vendor/stats', getVendorStats); // Get vendor dashboard stats

export default router;
