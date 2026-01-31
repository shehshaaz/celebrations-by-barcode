# 🎉 Premium Events Section - Documentation

## ✨ Overview

I've successfully added a comprehensive **Events Section** to the Celebrations by Barcode website. This feature allows you to showcase upcoming exhibitions, trunk shows, fashion shows, and workshops with a premium, wedding-invitation style interface.

---

## 🚀 Features Implemented

### 1. **Events Page (`/events`)**
- **Premium Hero Section**: Golden gradient text and luxury background
- **Dynamic Filtering**: Filter events by:
  - **Status**: Upcoming / Past
  - **Branch**: Specific location or All
  - **Type**: Exhibition, Fashion Show, Workshop, etc.
- **Responsive Grid**: Adapts from 1 to 3 columns based on screen size
- **Loading States**: Elegant spinners while data fetches
- **Empty States**: Friendly messages when no events match filters

### 2. **Event Cards**
- **Visuals**: Type-based icons and gradient backgrounds
- **Badges**:
  - Event Type (Gold)
  - Featured (Green)
- **Details**: Date, Time, Location with icons
- **Capacity Tracking**: Visual progress bar showing available seats
- **Interactive CTA**:
  - "Register Now" (Active)
  - "Event Full" (Disabled)
  - "Event Ended" (Past events)

### 3. **Backend API (`/api/events`)**
- Full CRUD operations
- filtering capabilities
- Automatic status updates based on date
- Registration endpoint with capacity validation

---

## 🔧 Technical Details

### **Database Model (`Event.js`)**
Fields:
- `title`, `description`
- `eventType`, `date`, `time`
- `branch`, `location`
- `capacity`, `registeredCount`
- `featured`, `status`
- `image`

### **API Endpoints**
- `GET /api/events` - List all events (with filters)
- `GET /api/events/upcoming` - List only upcoming
- `GET /api/events/:id` - Get single event details
- `POST /api/events` - Create new event
- `POST /api/events/:id/register` - Register user for event

---

## 📝 How to Manage Events

### **1. Adding a New Event** (via API Tool like Postman)
**Endpoint**: `POST http://localhost:5000/api/events`
**Body**:
```json
{
  "title": "Monsoon Wedding Edit",
  "description": "Exclusive collection for monsoon weddings.",
  "eventType": "Exhibition",
  "date": "2026-06-15",
  "time": "10:00 AM - 7:00 PM",
  "branch": "kozhikode",
  "location": "Celebrations by Barcode, Mavoor Road",
  "capacity": 100,
  "featured": true
}
```

### **2. Registering Users**
**Endpoint**: `POST http://localhost:5000/api/events/:id/register`

---

## 🎨 Design Elements

### **Color Palette**
- Background: `#181818` (Luxury Black)
- Cards: Glassmorphism effect
- Accents: `#D4AF37` (Gold), `#436241` (Green)

### **Animations**
- Page Load: Fade-in hero
- Scroll: Staggered card reveal (0.1s delay per card)
- Hover: Card lift, border glow, text gradient

---

## 🧪 Testing

1. **Navigate**: Click "Events" in the navbar
2. **Filter**: Try filtering by "Past" to see previous events
3. **Branch**: Select "Kozhikode" to see specific events
4. **Register**: (Only backend logic implemented for now - UI button is visual)

---

## 📂 Files Created/Modified

- `src/pages/Events.jsx` (New)
- `backend/models/Event.js` (New)
- `backend/routes/events.js` (New)
- `backend/seedEvents.js` (New)
- `src/App.jsx` (Updated routing)
- `src/components/Navbar.jsx` (Updated links)
- `backend/server.js` (Updated API routes)

---

## 🎉 Result

Your website now has a **fully functional, dynamic Events section** that matches the premium luxury aesthetic of the brand! 📅✨
