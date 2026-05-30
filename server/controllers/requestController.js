import Request from '../models/Request.js';
import VendorProfile from '../models/VendorProfile.js';
import Message from '../models/Message.js';

// Get all open requests for vendors to bid on
export const getOpenRequests = async (req, res) => {
  try {
    const requests = await Request.find({ status: 'open' })
      .populate('userId', 'fullName email contactNumber')
      .populate('bids.vendorId', 'fullName email')
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get vendor's submitted bids
export const getVendorBids = async (req, res) => {
  try {
    const vendorId = req.user.id;
    const requests = await Request.find({ 'bids.vendorId': vendorId })
      .populate('userId', 'fullName email contactNumber')
      .select('title description category budgetMin budgetMax location status bids createdAt');

    // Filter to show only this vendor's bids
    const vendorBids = requests.map(request => ({
      ...request.toObject(),
      bids: request.bids.filter(bid => bid.vendorId.toString() === vendorId)
    }));

    res.json(vendorBids);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Submit a bid on a request
export const submitBid = async (req, res) => {
  try {
    const { requestId, bidAmount, description, estimatedDays } = req.body;
    const vendorId = req.user.id;
    const vendorName = req.user.fullName;

    const request = await Request.findById(requestId);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    // Check if vendor already bid on this request
    const existingBid = request.bids.find(bid => bid.vendorId.toString() === vendorId);
    if (existingBid) {
      return res.status(400).json({ error: 'You have already bid on this request' });
    }

    // Get vendor profile for rating
    const vendorProfile = await VendorProfile.findOne({ userId: vendorId });

    const newBid = {
      vendorId,
      vendorName,
      bidAmount,
      description,
      estimatedDays,
      vendorRating: vendorProfile?.averageRating || 0,
    };

    request.bids.push(newBid);
    request.updatedAt = new Date();
    await request.save();

    // Notify user about new bid
    const message = new Message({
      senderId: vendorId,
      senderName: vendorName,
      senderRole: 'vendor',
      receiverId: request.userId,
      requestId,
      content: `${vendorName} has submitted a bid of ₹${bidAmount} for your request`,
      read: false,
    });
    await message.save();

    res.status(201).json({ message: 'Bid submitted successfully', bid: newBid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update bid price (vendor can lower their bid)
export const updateBid = async (req, res) => {
  try {
    const { requestId, bidAmount, description, estimatedDays } = req.body;
    const vendorId = req.user.id;

    const request = await Request.findById(requestId);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const bid = request.bids.find(bid => bid.vendorId.toString() === vendorId);
    if (!bid) {
      return res.status(404).json({ error: 'Bid not found' });
    }

    bid.bidAmount = bidAmount || bid.bidAmount;
    bid.description = description || bid.description;
    bid.estimatedDays = estimatedDays || bid.estimatedDays;

    request.updatedAt = new Date();
    await request.save();

    res.json({ message: 'Bid updated successfully', bid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get other vendors' bids for a specific request
export const getCompetitorBids = async (req, res) => {
  try {
    const { requestId } = req.params;
    const vendorId = req.user.id;

    const request = await Request.findById(requestId)
      .populate('bids.vendorId', 'fullName');

    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    // Return all bids for this request
    const competitorBids = request.bids.map(bid => ({
      vendorId: bid.vendorId._id,
      vendorName: bid.vendorId.fullName,
      bidAmount: bid.bidAmount,
      estimatedDays: bid.estimatedDays,
      vendorRating: bid.vendorRating,
      isOwnBid: bid.vendorId._id.toString() === vendorId,
    }));

    res.json(competitorBids);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Accept a bid (User accepting vendor's bid)
export const acceptBid = async (req, res) => {
  try {
    const { requestId, vendorId } = req.body;
    const userId = req.user.id;

    const request = await Request.findById(requestId);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    if (request.userId.toString() !== userId) {
      return res.status(403).json({ error: 'Only request creator can accept bids' });
    }

    const bid = request.bids.find(b => b.vendorId.toString() === vendorId);
    if (!bid) {
      return res.status(404).json({ error: 'Bid not found' });
    }

    request.acceptedBid = vendorId;
    bid.status = 'accepted';
    request.status = 'in-progress';

    // Mark other bids as rejected
    request.bids.forEach(b => {
      if (b.vendorId.toString() !== vendorId && b.status === 'pending') {
        b.status = 'rejected';
      }
    });

    await request.save();

    res.json({ message: 'Bid accepted', request });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get vendor's incoming messages
export const getVendorMessages = async (req, res) => {
  try {
    const vendorId = req.user.id;

    const messages = await Message.find({ receiverId: vendorId })
      .populate('senderId', 'fullName email')
      .sort({ createdAt: -1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Send a message
export const sendMessage = async (req, res) => {
  try {
    const { receiverId, requestId, content } = req.body;
    const senderId = req.user.id;

    const message = new Message({
      senderId,
      senderName: req.user.fullName,
      senderRole: req.user.role,
      receiverId,
      requestId,
      content,
    });

    await message.save();
    res.status(201).json({ message: 'Message sent successfully', data: message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get vendor profile
export const getVendorProfile = async (req, res) => {
  try {
    const vendorId = req.user.id;
    const profile = await VendorProfile.findOne({ userId: vendorId });

    if (!profile) {
      return res.status(404).json({ error: 'Vendor profile not found' });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update vendor profile
export const updateVendorProfile = async (req, res) => {
  try {
    const vendorId = req.user.id;
    const { businessName, businessDescription, services, experience, certifications, responseTime } = req.body;

    let profile = await VendorProfile.findOne({ userId: vendorId });

    if (!profile) {
      profile = new VendorProfile({ userId: vendorId });
    }

    profile.businessName = businessName || profile.businessName;
    profile.businessDescription = businessDescription || profile.businessDescription;
    profile.services = services || profile.services;
    profile.experience = experience || profile.experience;
    profile.certifications = certifications || profile.certifications;
    profile.responseTime = responseTime || profile.responseTime;
    profile.updatedAt = new Date();

    await profile.save();

    res.json({ message: 'Profile updated successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Upload shop images
export const uploadShopImages = async (req, res) => {
  try {
    const vendorId = req.user.id;
    const { images } = req.body; // Array of image URLs

    let profile = await VendorProfile.findOne({ userId: vendorId });

    if (!profile) {
      profile = new VendorProfile({ userId: vendorId, shopImages: images });
    } else {
      profile.shopImages = [...(profile.shopImages || []), ...images];
    }

    await profile.save();

    res.json({ message: 'Images uploaded successfully', shopImages: profile.shopImages });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get vendor dashboard stats
export const getVendorStats = async (req, res) => {
  try {
    const vendorId = req.user.id;

    // Get vendor profile
    const profile = await VendorProfile.findOne({ userId: vendorId });

    // Get total bids submitted
    const totalBids = await Request.countDocuments({ 'bids.vendorId': vendorId });

    // Get accepted bids
    const acceptedBids = await Request.countDocuments({ acceptedBid: vendorId });

    // Get completed jobs
    const completedJobs = await Request.countDocuments({
      acceptedBid: vendorId,
      status: 'completed'
    });

    // Get incoming messages count
    const unreadMessages = await Message.countDocuments({
      receiverId: vendorId,
      read: false
    });

    res.json({
      rating: profile?.averageRating || 0,
      totalReviews: profile?.totalReviews || 0,
      totalJobsCompleted: completedJobs,
      totalBids,
      acceptedBids,
      unreadMessages,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
