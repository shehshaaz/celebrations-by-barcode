# 🎩 Celebrations by Barcode

> **Premium Full-Stack Web Application for Men's Wedding & Ethnic Wear**

A modern, luxury-themed full-stack application built with React (Vite) and Node.js/Express, designed for a men's wedding and ethnic wear designing & stitching brand.

---

## 🌟 Features

### Frontend (React + Vite)
- ✨ **Modern Luxury Design** - Dark theme with royal olive green accents
- 🎨 **Interactive Outfit Designer** - Step-by-step custom outfit creation
- 📍 **Branch Locator** - 4 locations across South India
- 📅 **Appointment Booking** - Branch-wise consultation scheduling
- 🎭 **Smooth Animations** - Framer Motion for premium UX
- 📱 **Fully Responsive** - Mobile-first design approach
- 🎯 **SEO Optimized** - Proper meta tags and semantic HTML

### Backend (Node.js + Express + MongoDB)
- 🔌 **RESTful API** - Clean, scalable architecture
- 💾 **MongoDB Database** - Mongoose ODM for data modeling
- 📊 **Two Main Collections**:
  - Appointments (branch-wise bookings)
  - Outfit Designs (custom design requests)
- 🔒 **CORS Enabled** - Secure cross-origin requests
- ✅ **Input Validation** - Server-side data validation

---

## 🎨 Design System

### Color Palette
- **Primary Background**: `#181818` (Deep Luxury Black)
- **Accent/Highlights**: `#436241` (Royal Olive Green)
- **Gold Accents**: `#D4AF37` (Luxury Gold)
- **Text**: `#F5F5DC` (Soft Ivory)

### Typography
- **Display/Brand**: Playfair Display (Elegant Serif)
- **Headings**: Cormorant Garamond (Modern Serif)
- **Body**: Inter (Clean Sans-serif)

### Key Design Elements
- Glassmorphism effects
- Gradient text
- Smooth hover animations
- Luxury button effects
- Custom scrollbar

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Environment**: dotenv
- **CORS**: cors middleware

---

## 📁 Project Structure

```
celebrations-barcode/
├── src/                          # Frontend source
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── home/
│   │       ├── Hero.jsx
│   │       ├── Collections.jsx
│   │       ├── CustomStitching.jsx
│   │       ├── BrandStory.jsx
│   │       └── Testimonials.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Collections.jsx
│   │   ├── DesignOutfit.jsx
│   │   ├── Branches.jsx
│   │   └── About.jsx
│   ├── App.jsx
│   └── index.css
├── backend/
│   ├── models/
│   │   ├── Appointment.js
│   │   └── OutfitDesign.js
│   ├── routes/
│   │   ├── appointments.js
│   │   └── outfitDesign.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

#### 1. Clone the repository
```bash
git clone <repository-url>
cd barcode
```

#### 2. Install Frontend Dependencies
```bash
npm install
```

#### 3. Install Backend Dependencies
```bash
cd backend
npm install
```

#### 4. Configure Environment Variables
Create a `.env` file in the `backend` directory:
```env
MONGODB_URI=mongodb://localhost:27017/celebrations-barcode
PORT=5000
NODE_ENV=development
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/celebrations-barcode
```

---

## 🎯 Running the Application

### Development Mode

#### Start Backend Server
```bash
cd backend
npm run dev
```
Server runs on: `http://localhost:5000`

#### Start Frontend Development Server
```bash
# In root directory
npm run dev
```
Frontend runs on: `http://localhost:5173`

### Production Build

#### Build Frontend
```bash
npm run build
```

#### Start Backend in Production
```bash
cd backend
npm start
```

---

## 📡 API Endpoints

### Appointments

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/appointments` | Create new appointment |
| GET | `/api/appointments` | Get all appointments |
| GET | `/api/appointments/:id` | Get single appointment |
| PUT | `/api/appointments/:id` | Update appointment status |
| DELETE | `/api/appointments/:id` | Delete appointment |

#### Example POST Request (Appointment)
```json
{
  "branch": "kozhikode",
  "eventType": "Wedding",
  "outfitPreference": "Sherwani",
  "eventDate": "2026-06-15",
  "name": "John Doe",
  "phone": "+91 9876543210"
}
```

### Outfit Designs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/design-outfit` | Save custom outfit design |
| GET | `/api/design-outfit` | Get all designs |
| GET | `/api/design-outfit/:id` | Get single design |
| PUT | `/api/design-outfit/:id` | Update design status |
| DELETE | `/api/design-outfit/:id` | Delete design |

#### Example POST Request (Outfit Design)
```json
{
  "occasion": "wedding",
  "outfitType": "sherwani",
  "fabric": "silk",
  "color": "ivory",
  "stylingOptions": ["embroidery", "buttons"]
}
```

---

## 🏢 Branch Locations

1. **Kozhikode (Head Branch)**
   - Mavoor Road, Near Focus Mall
   - Kozhikode, Kerala – 673004

2. **Malappuram Branch**
   - Kottakkal Road, Opposite Bus Stand
   - Malappuram, Kerala – 676505

3. **Kochi Branch**
   - MG Road, Near Metro Station
   - Ernakulam, Kerala – 682016

4. **Bangalore Branch**
   - Commercial Street
   - Bengaluru, Karnataka – 560001

---

## 🎭 Collections

- 👑 **Sherwani** - Regal traditional wear
- 🎩 **Designer Suits** - Contemporary elegance
- ✨ **Kurtha Sets** - Comfortable sophistication
- 🎯 **Waistcoats** - Refined accessories
- ⚜️ **Jodhpuri** - Royal heritage

---

## 🔧 Configuration

### Tailwind CSS
Custom configuration includes:
- Luxury color palette
- Custom fonts (Google Fonts)
- Animation utilities
- Glassmorphism utilities

### Framer Motion
Used for:
- Page transitions
- Scroll animations
- Hover effects
- Interactive elements

---

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

---

## 🎨 Custom Styling Classes

- `.glass` - Glassmorphism effect
- `.gradient-text` - Gold gradient text
- `.luxury-btn` - Premium button with shine effect
- `.card-hover` - Smooth card hover animation
- `.luxury-underline` - Animated underline effect

---

## 🔐 Security Features

- Input validation on both client and server
- CORS configuration
- Environment variable protection
- MongoDB injection prevention (Mongoose)

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Update API endpoint in production

### Backend (Heroku/Railway/Render)
1. Set environment variables
2. Deploy from `backend` directory
3. Ensure MongoDB Atlas connection

---

## 📝 Future Enhancements

- [ ] User authentication
- [ ] Admin dashboard
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Image upload for custom designs
- [ ] Real-time chat support
- [ ] Order tracking system
- [ ] Customer reviews and ratings

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

---

## 📄 License

This project is licensed under the ISC License.

---

## 👨‍💻 Author

**Celebrations by Barcode Development Team**

---

## 🙏 Acknowledgments

- Google Fonts for premium typography
- Framer Motion for smooth animations
- Tailwind CSS for utility-first styling
- MongoDB for flexible data storage

---

## 📞 Support

For support, email: info@celebrationsbybarcode.com

---

**Built with ❤️ for creating unforgettable wedding experiences**
