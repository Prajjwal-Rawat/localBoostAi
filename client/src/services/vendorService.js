import api from './api';

// Get all open requests for vendors
export const getOpenRequests = async () => {
  try {
    const response = await api.get('/requests/open');
    return response.data;
  } catch (error) {
    console.error('Error fetching open requests:', error);
    throw error;
  }
};

// Get vendor's submitted bids
export const getVendorBids = async () => {
  try {
    const response = await api.get('/vendor/bids');
    return response.data;
  } catch (error) {
    console.error('Error fetching vendor bids:', error);
    throw error;
  }
};

// Submit a bid on a request
export const submitBid = async (requestId, bidAmount, description, estimatedDays) => {
  try {
    const response = await api.post('/vendor/bid', {
      requestId,
      bidAmount,
      description,
      estimatedDays,
    });
    return response.data;
  } catch (error) {
    console.error('Error submitting bid:', error);
    throw error;
  }
};

// Update bid price
export const updateBid = async (requestId, bidAmount, description, estimatedDays) => {
  try {
    const response = await api.put('/vendor/bid', {
      requestId,
      bidAmount,
      description,
      estimatedDays,
    });
    return response.data;
  } catch (error) {
    console.error('Error updating bid:', error);
    throw error;
  }
};

// Get competitor bids for a request
export const getCompetitorBids = async (requestId) => {
  try {
    const response = await api.get(`/requests/${requestId}/competitor-bids`);
    return response.data;
  } catch (error) {
    console.error('Error fetching competitor bids:', error);
    throw error;
  }
};

// Accept a bid
export const acceptBid = async (requestId, vendorId) => {
  try {
    const response = await api.post('/requests/accept-bid', {
      requestId,
      vendorId,
    });
    return response.data;
  } catch (error) {
    console.error('Error accepting bid:', error);
    throw error;
  }
};

// Get vendor messages
export const getVendorMessages = async () => {
  try {
    const response = await api.get('/vendor/messages');
    return response.data;
  } catch (error) {
    console.error('Error fetching messages:', error);
    throw error;
  }
};

// Send a message
export const sendMessage = async (receiverId, requestId, content) => {
  try {
    const response = await api.post('/messages', {
      receiverId,
      requestId,
      content,
    });
    return response.data;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

// Get vendor profile
export const getVendorProfile = async () => {
  try {
    const response = await api.get('/vendor/profile');
    return response.data;
  } catch (error) {
    console.error('Error fetching vendor profile:', error);
    throw error;
  }
};

// Update vendor profile
export const updateVendorProfile = async (profileData) => {
  try {
    const response = await api.put('/vendor/profile', profileData);
    return response.data;
  } catch (error) {
    console.error('Error updating vendor profile:', error);
    throw error;
  }
};

// Upload shop images
export const uploadShopImages = async (images) => {
  try {
    const response = await api.post('/vendor/shop-images', {
      images,
    });
    return response.data;
  } catch (error) {
    console.error('Error uploading shop images:', error);
    throw error;
  }
};

// Get vendor dashboard stats
export const getVendorStats = async () => {
  try {
    const response = await api.get('/vendor/stats');
    return response.data;
  } catch (error) {
    console.error('Error fetching vendor stats:', error);
    throw error;
  }
};
