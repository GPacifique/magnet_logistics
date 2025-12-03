# Magnet Logistics Website

A modern, professional website for a logistics and transportation company built with React and Vite.

## 🚀 Features

### Pages
- **Home**: Hero section with company slogan, highlights, featured services, testimonials, and quick contact form
- **About Us**: Company mission/vision/values, team overview, statistics, and achievements
- **Services**: Detailed service offerings including Road Freight, Air Freight, Sea Freight, Warehousing, Last-Mile Delivery, and Logistics Consultancy
- **Shipment Tracking**: Real-time tracking interface with sample tracking functionality
- **Request a Quote**: Comprehensive quote request form with auto-confirmation
- **Contact Us**: Contact form, company addresses, Google Maps integration, and regional offices

### Key Features
- ✅ Modern, responsive design (mobile-first approach)
- ✅ Professional blue, white, and dark grey color palette
- ✅ Smooth animations and transitions
- ✅ Real-time shipment tracking interface
- ✅ Floating WhatsApp button for instant communication
- ✅ Live chat widget
- ✅ SEO-optimized with meta tags
- ✅ Fast loading with Vite
- ✅ Accessible navigation with React Router

### Design Elements
- Clean, corporate aesthetic
- Professional imagery placeholders
- Intuitive navigation
- Mobile-responsive layout
- Modern gradient effects
- Smooth page transitions

## 🛠️ Technologies Used

- **React 19.2.0** - Frontend library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and development server
- **CSS3** - Styling with modern features
- **Google Fonts (Inter)** - Typography

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🏗️ Project Structure

```
magnetlogistics/
├── public/               # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── WhatsAppButton.jsx
│   │   └── ChatWidget.jsx
│   ├── pages/          # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Tracking.jsx
│   │   ├── Quote.jsx
│   │   └── Contact.jsx
│   ├── App.jsx         # Main app component
│   ├── App.css         # Global app styles
│   ├── index.css       # Global base styles
│   └── main.jsx        # Entry point
├── index.html          # HTML template
└── package.json        # Dependencies
```

## 🎨 Design System

### Colors
- **Primary Blue**: `#3b82f6`
- **Primary Dark**: `#1e3a8a`
- **Secondary Grey**: `#64748b`
- **Light Grey**: `#f8fafc`
- **White**: `#ffffff`

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 968px
- **Desktop**: > 968px

## 🚀 Build for Production

```bash
npm run build
```

The optimized files will be generated in the `dist/` directory.

## 🔍 SEO Features

- Meta descriptions and keywords
- Open Graph tags for social media sharing
- Twitter Card integration
- Semantic HTML structure
- Fast loading times
- Mobile-responsive design

## 📞 Contact Integration

### WhatsApp
- Floating button with hover tooltip
- Pre-filled message template
- Phone: +1 (555) 123-4567

### Chat Widget
- Interactive chat interface
- Quick reply options
- Online status indicator

## 🎯 Business Features

### Statistics
- 20+ Years of Experience
- 500K+ Deliveries Completed
- 250+ Fleet Vehicles
- 50+ Regions Served
- 2,000+ Happy Clients
- 99.8% On-Time Delivery

### Services Offered
1. Road Freight (FTL & LTL)
2. Air Freight (Express & Economy)
3. Sea Freight (FCL & LCL)
4. Warehousing & Distribution
5. Last-Mile Delivery
6. Logistics Consultancy

## 🔒 Security

- HTTPS ready
- Secure form submissions
- Input validation
- XSS protection

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Customization

### Update Company Information
Edit the following files to customize company details:
- `src/components/Footer.jsx` - Contact information
- `src/pages/About.jsx` - Company statistics and team
- `src/pages/Contact.jsx` - Office locations and contact details

### Update Colors
Modify the CSS variables in `src/index.css`:
```css
:root {
  --primary-blue: #3b82f6;
  --primary-dark: #1e3a8a;
  /* Add your colors */
}
```

### Update WhatsApp Number
Change the phone number in `src/components/WhatsAppButton.jsx`:
```javascript
const phoneNumber = '15551234567'; // Your number
```

## 🤝 Contributing

This is a custom business website. For modifications or improvements, please contact the development team.

## 📄 License

Copyright © 2025 Magnet Logistics. All rights reserved.

## 🎉 Credits

- Design & Development: Custom built with React
- Icons: Unicode Emoji
- Fonts: Google Fonts (Inter)

---

**Your Cargo, Our Commitment** 🧲

For support or inquiries, contact: info@magnetlogistics.com
