# Vendor Dashboard - Architecture & Data Flow

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                          │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         VendorDashboard (Main Page)                  │   │
│  │  ├─ Browse Requests Tab                              │   │
│  │  │  └─ VendorRequestCard (Bidding UI)               │   │
│  │  ├─ My Bids Tab                                      │   │
│  │  ├─ Messages Tab                                     │   │
│  │  │  └─ VendorMessagesPanel                          │   │
│  │  └─ Profile Tab                                      │   │
│  │     └─ VendorProfileCard (Profile Management)       │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ↓                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │   vendorService.js (API Client)                      │   │
│  │   - getOpenRequests()                                 │   │
│  │   - submitBid()                                       │   │
│  │   - getCompetitorBids()                               │   │
│  │   - sendMessage()                                     │   │
│  │   - updateVendorProfile()                             │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ↓                                   │
│           API Calls (axios with auth token)                  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                           ↓
                    HTTP Requests
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND (Express)                          │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │   requestRoutes.js                                    │   │
│  │   - GET  /requests/open                              │   │
│  │   - POST /vendor/bid                                 │   │
│  │   - PUT  /vendor/bid                                 │   │
│  │   - GET  /vendor/bids                                │   │
│  │   - GET  /requests/:id/competitor-bids               │   │
│  │   - GET  /vendor/messages                            │   │
│  │   - POST /messages                                   │   │
│  │   - GET  /vendor/profile                             │   │
│  │   - PUT  /vendor/profile                             │   │
│  │   - POST /vendor/shop-images                         │   │
│  │   - GET  /vendor/stats                               │   │
│  └──────────────────────────────────────────────────────┘   │
│         (All protected routes have authMiddleware)           │
│                           ↓                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │   requestController.js                                │   │
│  │   - Bid management logic                              │   │
│  │   - Message handling                                  │   │
│  │   - Profile operations                                │   │
│  │   - Stats calculations                                │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ↓                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │   Models (Mongoose)                                  │   │
│  │   - Request                                           │   │
│  │   - VendorProfile                                     │   │
│  │   - Message                                           │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ↓                                   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                           ↓
                    Database Queries
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                  MongoDB Database                            │
│                                                               │
│  Collections:                                                │
│  ├─ users (existing)                                         │
│  ├─ requests (new)                                           │
│  ├─ vendorprofiles (new)                                     │
│  └─ messages (new)                                           │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Flow: Submitting a Bid

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Vendor Views Request in "Browse Requests" Tab             │
│    - VendorRequestCard displays request details            │
│    - Shows budget range, location, category                │
│    - "View Market Prices" button visible                   │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. Vendor Clicks "View Market Prices"                       │
│    - Frontend calls getCompetitorBids(requestId)            │
│    - Backend queries Request.findById(requestId)            │
│    - Returns all bids sorted by price                       │
│    - Display: [Vendor A: ₹3500, Vendor B: ₹4200, ...]      │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. Vendor Analyzes Competitive Pricing                      │
│    - Can see lowest and highest bids                        │
│    - Sees vendor names and ratings                          │
│    - Decides optimal bid price                              │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. Vendor Submits Bid Form                                  │
│    Form Data:                                               │
│    - bidAmount: 3200 (lower than competitors)               │
│    - estimatedDays: 2                                       │
│    - description: "Fast service, 10+ years experience"      │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. Frontend Validation & API Call                           │
│    - Validate: bidAmount > 0, estimatedDays > 0             │
│    - POST /vendor/bid with auth token                       │
│    - Include vendorId from JWT token                        │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 6. Backend Processing (submitBid Controller)                │
│    - Verify vendor token (authMiddleware)                   │
│    - Find request by ID                                     │
│    - Check if vendor already bid (prevent duplicates)       │
│    - Get vendor profile for rating                          │
│    - Create bid object with:                                │
│      * vendorId, vendorName, bidAmount                      │
│      * description, estimatedDays, vendorRating             │
│    - Push bid to Request.bids array                         │
│    - Save request to database                               │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 7. Automatic Notifications                                  │
│    - Create Message record to notify user:                  │
│      "John has submitted a bid of ₹3200 for your request"   │
│    - Mark message as unread                                 │
│    - Save to database                                       │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 8. Success Response to Frontend                             │
│    - Return: { message: "Bid submitted", bid: {...} }       │
│    - Toast: "Bid submitted successfully!"                   │
│    - Update UI: Show "✓ Bid submitted: ₹3200"               │
│    - Refresh requests list                                  │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Flow: Updating/Lowering Bid

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Vendor in "My Bids" Tab Sees Their Bid                   │
│    - Shows: "Pending ⏳", Amount: ₹3200, Days: 2            │
│    - Competitor now bid ₹3000                               │
│    - Vendor wants to lower bid to ₹2900                     │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. Vendor Clicks "Update Bid" on Their Bid Card             │
│    - Form Pre-fills with Current Values                     │
│    - Changes bidAmount: 3200 → 2900                         │
│    - Optionally updates description & estimatedDays         │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. Frontend API Call                                        │
│    - PUT /vendor/bid with updated data                      │
│    - Include requestId & vendorId in body                   │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. Backend Updates Bid in Database                          │
│    - Find Request by requestId                              │
│    - Find Bid in bids array by vendorId                     │
│    - Update: bidAmount, description, estimatedDays          │
│    - Save request                                           │
│    - Return updated bid                                     │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. UI Updates to Show New Price                             │
│    - "Your bid: ₹2900" (updated)                            │
│    - "Next lowest bid: ₹3000" (more competitive)            │
│    - Toast: "Bid updated successfully!"                     │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Flow: Viewing Vendor Profile

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Vendor Clicks "My Profile" Tab                           │
│    - Frontend calls getVendorProfile()                      │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. Backend Fetches Profile                                  │
│    - Query: VendorProfile.findOne({ userId: vendorId })     │
│    - If not found, show empty profile                       │
│    - If found, populate all fields                          │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. Display Read-Only View                                   │
│    Shows:                                                    │
│    - Business Name, Description                             │
│    - Services (badges)                                      │
│    - Rating: 4.8/5 (from profile)                           │
│    - Jobs Completed: 15                                     │
│    - Shop Images (grid)                                     │
│    - Certifications                                         │
│    - "Edit Profile" Button                                  │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. Vendor Clicks "Edit Profile"                             │
│    - Switch to edit mode                                    │
│    - Show form with current values pre-filled               │
│    - Enable file upload for images                          │
│    - Show "Save Changes" button                             │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. Save Updated Profile                                     │
│    - PUT /vendor/profile with updated data                  │
│    - Backend updates VendorProfile document                 │
│    - Upload images to cloud storage                         │
│    - Save image URLs to database                            │
│    - Return success message                                 │
│    - Switch back to read-only view                          │
└─────────────────────────────────────────────────────────────┘
```

---

## Request Status Lifecycle

```
User Creates Request
       ↓
Status: "OPEN"
├─ Vendors submit bids
├─ All bids visible to user
├─ Vendors can see & adjust prices
       ↓
User Accepts Best Bid
       ↓
Status: "IN-PROGRESS"
├─ Accepted bid marked as "accepted"
├─ Other bids marked as "rejected"
├─ User & Vendor can message
├─ Job progress can be tracked
       ↓
Request Completion
       ↓
Status: "COMPLETED"
├─ User can rate vendor
├─ Vendor stats updated (rating, jobs completed)
       ↓
OR User Cancels
       ↓
Status: "CANCELLED"
├─ All bids marked as cancelled
├─ No further action possible
```

---

## Key Database Relationships

### Request ↔ Bids (One-to-Many)
```javascript
Request {
  _id: ObjectId,
  userId: ObjectId,
  title: String,
  bids: [
    {
      vendorId: ObjectId,  // Foreign key to User
      bidAmount: Number,
      vendorName: String,
      vendorRating: Number,
      // ... more bid data
    }
  ],
  acceptedBid: ObjectId  // Reference to winning vendor
}
```

### User ↔ VendorProfile (One-to-One)
```javascript
User {
  _id: ObjectId,
  email: String,
  role: "vendor"
}

VendorProfile {
  userId: ObjectId,  // Unique index
  businessName: String,
  averageRating: Number,
  shopImages: [String]
  // ... more profile data
}
```

### Messages (Many-to-Many via Request)
```javascript
Message {
  senderId: ObjectId,      // User or Vendor
  receiverId: ObjectId,    // Vendor or User
  requestId: ObjectId,     // Links back to request
  content: String,
  read: Boolean
}
```

---

## API Response Examples

### GET /requests/open (Browse Requests)
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "AC Repair needed urgently",
    "description": "My AC is not cooling properly",
    "category": "AC Repair",
    "budgetMin": 3000,
    "budgetMax": 5000,
    "location": "Bangalore",
    "status": "open",
    "userId": {
      "_id": "507f1f77bcf86cd799439010",
      "fullName": "Rajesh Kumar"
    },
    "bids": [
      {
        "vendorId": "507f1f77bcf86cd799439012",
        "vendorName": "John's Services",
        "bidAmount": 3500,
        "estimatedDays": 2,
        "vendorRating": 4.8,
        "status": "pending"
      }
    ],
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

### GET /requests/:id/competitor-bids
```json
[
  {
    "vendorId": "507f1f77bcf86cd799439012",
    "vendorName": "John's Services",
    "bidAmount": 3500,
    "estimatedDays": 2,
    "vendorRating": 4.8,
    "isOwnBid": false
  },
  {
    "vendorId": "507f1f77bcf86cd799439013",
    "vendorName": "Quick Repair Co",
    "bidAmount": 4000,
    "estimatedDays": 1,
    "vendorRating": 4.5,
    "isOwnBid": true
  }
]
```

---

## Error Handling Examples

### Already Bid on Request
```json
{
  "error": "You have already bid on this request"
}
```

### Unauthorized Access
```json
{
  "message": "Missing authorization header"
}
```

### Profile Not Found
```json
{
  "error": "Vendor profile not found"
}
```

---

## Performance Considerations

1. **Indexing**: Add indexes on frequently queried fields
2. **Caching**: Cache vendor stats for 5 minutes
3. **Pagination**: Implement for large request lists
4. **Lazy Loading**: Load images only when visible
5. **Rate Limiting**: Limit bid submissions to 1 per 10 seconds
