# Quick Start Guide - Vendor Dashboard

## Installation & Setup (5 minutes)

### Step 1: Install Backend Dependencies
```bash
cd server
npm install
```

### Step 2: Install Frontend Dependencies
```bash
cd client
npm install
```

### Step 3: Set Environment Variables
Create `.env` file in `server/` folder:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/localboost
JWT_SECRET=localboost-secret
NODE_ENV=development
```

### Step 4: Start MongoDB
```bash
# On Windows with MongoDB installed:
mongod

# Or if using Docker:
docker run -d -p 27017:27017 --name mongodb mongo
```

### Step 5: Start Backend Server
```bash
cd server
npm start
# Should show: Backend running on http://localhost:4000
```

### Step 6: Start Frontend Dev Server
In a new terminal:
```bash
cd client
npm run dev
# Should show: Local: http://localhost:5173
```

---

## Testing the Vendor Dashboard (10 minutes)

### Test Flow:

#### 1️⃣ Create User Account (to post requests)
- Go to http://localhost:5173
- Click "Signup"
- Select role: **User**
- Fill in details
- Click "Signup"
- Login

#### 2️⃣ Create a Service Request
- Go to "Post Request" page
- Fill in:
  - Title: "AC Repair needed"
  - Category: "AC Repair"
  - Budget: 3000-5000
  - Location: "Bangalore"
  - Description: "AC not cooling"
- Submit

#### 3️⃣ Create Vendor Account
- Logout (top right menu)
- Go back to home
- Click "Signup"
- Select role: **Vendor**
- Fill in details
- Click "Signup"
- Login

#### 4️⃣ Access Vendor Dashboard
- After vendor login, auto-redirect to `/dashboard/vendor`
- Should see 4 tabs: Browse, My Bids, Messages, Profile

#### 5️⃣ Test Browse & Bidding
- Click "Browse Requests" tab
- Should see the request you posted as user
- Click "Submit Bid"
- Enter:
  - Bid Amount: 3500
  - Days: 2
  - Description: "Fast service"
- Click "Submit Your Bid"
- Should see success message

#### 6️⃣ Test Price Comparison
- On same request card, click "View Market Prices"
- Should show your bid
- Create another vendor account and bid lower price
- First vendor should see both bids

#### 7️⃣ Test Profile Management
- Click "My Profile" tab
- Click "Edit Profile"
- Fill in:
  - Business Name: "John's AC Services"
  - Services: "AC Repair, Installation, Maintenance"
  - Experience: "10+ years"
  - Response Time: "Within 2 hours"
- Click "Save Changes"
- Should see profile updated

#### 8️⃣ Test Messages
- As user: Send message to vendor
- Switch to vendor account
- Click "Messages" tab
- Should see unread message count
- Open message and reply

---

## Common Commands

### Start All Services
```bash
# Terminal 1: MongoDB
mongod

# Terminal 2: Backend
cd server && npm start

# Terminal 3: Frontend
cd client && npm run dev
```

### Useful MongoDB Commands
```bash
# Connect to local MongoDB
mongosh

# Use localboost database
use localboost

# View all requests
db.requests.find().pretty()

# View all vendor profiles
db.vendorprofiles.find().pretty()

# View all messages
db.messages.find().pretty()

# Clear all collections (reset)
db.requests.deleteMany({})
db.vendorprofiles.deleteMany({})
db.messages.deleteMany({})
db.users.deleteMany({})
```

### Debug Frontend
Add console logs in `vendorService.js`:
```javascript
export const getOpenRequests = async () => {
  try {
    console.log('Fetching open requests...');
    const response = await api.get('/requests/open');
    console.log('Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error:', error.response?.data);
    throw error;
  }
};
```

### Debug Backend
Add logs in `requestController.js`:
```javascript
export const getOpenRequests = async (req, res) => {
  console.log('GET /requests/open called');
  try {
    const requests = await Request.find({ status: 'open' });
    console.log(`Found ${requests.length} open requests`);
    res.json(requests);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
};
```

---

## Feature Checklist

After setup, verify all features work:

### Vendor Dashboard
- [ ] Browse Requests tab shows user requests
- [ ] Can submit bid with amount and days
- [ ] "View Market Prices" shows competitor bids
- [ ] Bid price sorted from lowest to highest
- [ ] "My Bids" tab shows submitted bids
- [ ] Can update bid to lower price
- [ ] Bid status shows as "Pending"

### Profile Management
- [ ] Click "Edit Profile" opens form
- [ ] Can update business name
- [ ] Can add services (comma-separated)
- [ ] Can add experience
- [ ] Can set response time
- [ ] Can add certifications
- [ ] Changes save to database

### Messaging
- [ ] Messages tab shows unread count
- [ ] Can view messages from users
- [ ] Can reply to messages
- [ ] Messages persist after page reload

### Dashboard Stats
- [ ] Shows average rating
- [ ] Shows total jobs completed
- [ ] Shows total bids count
- [ ] Shows accepted bids
- [ ] Shows unread messages count

---

## Troubleshooting

### Issue: Backend won't start
```
Error: Cannot find module 'express'
→ Run: cd server && npm install
```

### Issue: MongoDB connection error
```
Error: connect ECONNREFUSED
→ Make sure MongoDB is running (mongod in another terminal)
```

### Issue: "Cannot GET /api/requests/open"
```
→ Check index.js has: app.use('/api', requestRoutes);
→ Restart backend server
```

### Issue: Vendor dashboard shows no requests
```
→ First create requests as User account
→ Check browser console for API errors
→ Check backend logs for errors
```

### Issue: Bid form not submitting
```
→ Check if bid amount is within budget range
→ Check browser console for validation errors
→ Ensure you're logged in as vendor
```

### Issue: "Authorization header missing"
```
→ Check localStorage for 'authToken'
→ Open DevTools → Application → Storage → localStorage
→ Should show: authToken with JWT value
→ If missing, login again
```

### Issue: Images not uploading
```
→ Image upload currently expects URLs (not files)
→ For production, integrate Cloudinary or AWS S3
→ Currently just simulates upload
```

---

## Making Your First Changes

### Add a new field to vendor profile:

1. **Backend**: Update `server/models/VendorProfile.js`
```javascript
const vendorProfileSchema = new mongoose.Schema({
  // ... existing fields
  phoneNumber: String,  // Add this
});
```

2. **Backend**: Update `server/controllers/requestController.js`
```javascript
export const updateVendorProfile = async (req, res) => {
  try {
    const { phoneNumber } = req.body;  // Add this
    // ... rest of code
    profile.phoneNumber = phoneNumber || profile.phoneNumber;
  }
};
```

3. **Frontend**: Update `client/src/components/VendorProfileCard.jsx`
```javascript
const [formData, setFormData] = useState({
  // ... existing fields
  phoneNumber: profile?.phoneNumber || '',  // Add this
});

// In form:
<input 
  type="tel"
  name="phoneNumber"
  value={formData.phoneNumber}
  onChange={handleInputChange}
  placeholder="Your phone number"
/>
```

4. **Restart both servers**
```bash
# Backend: Ctrl+C then npm start
# Frontend: Ctrl+C then npm run dev
```

---

## API Testing with cURL

### Get all open requests
```bash
curl http://localhost:4000/api/requests/open
```

### Submit a bid (replace with your token)
```bash
curl -X POST http://localhost:4000/api/vendor/bid \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "requestId": "REQUEST_ID",
    "bidAmount": 3500,
    "description": "Fast service",
    "estimatedDays": 2
  }'
```

### Get vendor profile
```bash
curl http://localhost:4000/api/vendor/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## Next Steps

1. **Deploy**: Push to GitHub/deploy to Heroku or similar
2. **Image Upload**: Integrate Cloudinary or AWS S3
3. **Payments**: Add Razorpay or Stripe integration
4. **Notifications**: Add email/SMS notifications
5. **Reviews**: Add rating system for completed jobs
6. **Admin Panel**: Create admin dashboard to manage vendors

---

## Support

For issues or questions:
1. Check browser console (F12) for errors
2. Check backend terminal for error logs
3. Check MongoDB to verify data is saved
4. Review VENDOR_INTEGRATION_CHECKLIST.md
5. Review VENDOR_ARCHITECTURE.md for data flow

Happy coding! 🚀
