# Integration Checklist - Vendor Dashboard

## Backend Setup

### ✅ Models Created
- [x] Request.js - Service requests with bidding
- [x] VendorProfile.js - Vendor information & stats
- [x] Message.js - User-Vendor communication

### ✅ Controllers & Routes
- [x] requestController.js - All business logic
- [x] requestRoutes.js - API endpoints
- [x] Updated index.js - Registered routes

### ⚠️ Still Need To Do
- [ ] Update User model to track vendor statistics (totalJobsCompleted, averageRating)
- [ ] Add role-based middleware to verify vendor role
- [ ] Set up image upload service (currently uses string URLs)
- [ ] Add request model creation endpoint for users
- [ ] Add job completion/rating endpoints

---

## Frontend Setup

### ✅ Components Created
- [x] VendorRequestCard.jsx - Bid submission & price comparison
- [x] VendorProfileCard.jsx - Profile management & image upload
- [x] VendorMessagesPanel.jsx - Messaging interface
- [x] VendorDashboard.jsx - Main dashboard (4 tabs)

### ✅ Services Created
- [x] vendorService.js - All API client methods

### ⚠️ Still Need To Do
- [ ] Add loading states & error boundaries
- [ ] Implement image upload to cloud storage (AWS S3, Cloudinary, etc.)
- [ ] Add real-time notifications (Socket.io)
- [ ] Add pagination for requests/messages
- [ ] Add search & filter functionality

---

## Critical Configuration

### Environment Variables (Backend)
```bash
# .env file in server/
PORT=4000
MONGODB_URI=mongodb://localhost:27017/localboost
JWT_SECRET=localboost-secret
NODE_ENV=development
```

### Tailwind CSS (Frontend)
Make sure your tailwind.config.js includes:
```javascript
content: [
  "./src/**/*.{js,jsx}",
]
```

---

## Testing Workflow

### 1. Start Backend
```bash
cd server
npm install
npm start
```

### 2. Start Frontend
```bash
cd client
npm run dev
```

### 3. Create Test Vendor Account
- Go to signup page
- Select "Vendor" role
- Create account

### 4. Test Vendor Dashboard
- Login as vendor
- Should redirect to `/dashboard/vendor`
- Browse requests tab (initially empty - create requests as user first)
- Try submitting a bid
- View competitor bids
- Update profile with business info

---

## Known Issues & Fixes

### Issue 1: "Missing authorization header"
**Cause**: Frontend not sending auth token
**Fix**: Ensure api.js in services has proper interceptor:
```javascript
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Issue 2: "Cannot POST /requests/open"
**Cause**: requestRoutes not registered in index.js
**Fix**: Verify index.js has:
```javascript
import requestRoutes from './routes/requestRoutes.js';
app.use('/api', requestRoutes);
```

### Issue 3: User not authenticated
**Cause**: Missing req.user in controller
**Fix**: Ensure authMiddleware is applied to protected routes

### Issue 4: Dashboard stats not loading
**Cause**: API endpoint returning null
**Fix**: Create vendor profile first via updateVendorProfile endpoint

---

## Database Seeding (Optional)

To test with sample requests, seed the database:

```javascript
// Create sample request
POST /api/requests/open with:
{
  "title": "AC Repair needed",
  "description": "AC not cooling",
  "category": "AC Repair",
  "budgetMin": 3000,
  "budgetMax": 5000,
  "location": "Bangalore"
}
```

---

## Image Upload Options

Choose one and update uploadShopImages:

### Option 1: Cloudinary
```javascript
import cloudinary from 'cloudinary';

const uploadImage = async (file) => {
  const result = await cloudinary.uploader.upload(file);
  return result.secure_url;
};
```

### Option 2: AWS S3
```javascript
import AWS from 'aws-sdk';

const uploadImage = async (file) => {
  const s3 = new AWS.S3();
  const result = await s3.upload({...}).promise();
  return result.Location;
};
```

### Option 3: Local Storage (Development)
```javascript
const uploadImage = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return fetch('/api/upload', { method: 'POST', body: formData });
};
```

---

## Performance Optimization

### Add Pagination
```javascript
// In getOpenRequests:
const skip = (page - 1) * limit;
const requests = await Request.find({ status: 'open' })
  .skip(skip)
  .limit(limit);
```

### Add Caching
```javascript
// Cache vendor stats for 5 minutes
const getCachedStats = async (vendorId) => {
  const cacheKey = `vendor-stats-${vendorId}`;
  // Check cache...
};
```

### Add Indexing
```javascript
// In Request model:
requestSchema.index({ status: 1, createdAt: -1 });
requestSchema.index({ 'bids.vendorId': 1 });
```

---

## Security Checklist

- [ ] Validate all input in controllers
- [ ] Sanitize user inputs
- [ ] Add rate limiting to API endpoints
- [ ] Verify vendor role before accessing vendor-only routes
- [ ] Use HTTPS in production
- [ ] Add CSRF protection
- [ ] Implement request validation middleware

---

## Monitoring & Logging

Add logging to track vendor actions:
```javascript
// In requestController:
console.log(`Vendor ${req.user.id} submitted bid for request ${requestId}`);
```

---

## Support & Debugging

### Enable Debug Mode (Frontend)
```javascript
// In vendorService.js
const DEBUG = true;
if (DEBUG) console.log('API Call:', endpoint);
```

### Check MongoDB Connection
```bash
# From server directory
mongosh # connects to local MongoDB
use localboost
db.requests.find().pretty() # view all requests
```

---

## Next Steps for Production

1. [ ] Set up proper image CDN
2. [ ] Add email notifications
3. [ ] Implement payment gateway
4. [ ] Add job completion workflow
5. [ ] Set up vendor verification process
6. [ ] Add analytics dashboard
7. [ ] Implement search/filters
8. [ ] Add user reviews system
9. [ ] Set up monitoring/logging
10. [ ] Add API documentation (Swagger/OpenAPI)
