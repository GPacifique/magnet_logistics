# 🚀 Quick Start Guide - Magnet Logistics Website

## Getting Started (3 Simple Steps)

### 1. Start Development Server
```bash
npm run dev
```
The website will open at: **http://localhost:5173** (or 5174 if 5173 is busy)

### 2. View the Website
Open your browser and navigate to the local URL shown in the terminal.

### 3. Navigate Pages
- **Home**: Main landing page with hero and services
- **About Us**: Company information and team
- **Services**: Detailed service offerings
- **Track Shipment**: Try tracking with: `MGL123456789`
- **Get Quote**: Fill out the quote request form
- **Contact**: View contact information and regional offices

---

## 📱 Test Responsive Design

### Desktop View (Default)
- Full navigation menu
- Multi-column layouts
- Hover effects active

### Tablet View (768px - 968px)
1. Resize browser window to ~800px width
2. Layouts adjust to 2 columns
3. Navigation remains full

### Mobile View (< 768px)
1. Resize browser to phone width (~375px)
2. Hamburger menu appears
3. Single column layouts
4. Touch-optimized buttons

---

## 🎨 Interactive Features to Test

### ✅ Navigation
- Click different menu items
- Mobile: Toggle hamburger menu
- Notice active page highlighting

### ✅ WhatsApp Button (Bottom Right)
- Hover to see tooltip
- Click to open WhatsApp (opens in new tab)

### ✅ Chat Widget (Bottom Left)
- Click to open/close chat window
- Try quick reply buttons
- Type in message field

### ✅ Forms
1. **Quote Request** (`/quote`)
   - Fill all fields
   - Submit to see success message
   
2. **Contact Form** (`/contact`)
   - Complete and submit
   - View confirmation

3. **Tracking** (`/tracking`)
   - Enter: `MGL123456789`
   - See shipment timeline

### ✅ Animations
- Scroll through pages
- Notice fade-in effects
- Hover over cards and buttons
- Check gradient backgrounds

---

## 🎯 Key Pages Overview

### 🏠 Home Page
**Features:**
- Hero section with CTA buttons
- 4 highlight cards (Fast Delivery, Tracking, Pricing, Coverage)
- 6 featured services with icons
- 3 client testimonials
- Quick contact form

**Test:**
- Click "Request a Quote" → Goes to Quote page
- Click "Track Shipment" → Goes to Tracking page
- Fill quick contact form at bottom

---

### 📖 About Us Page
**Features:**
- Mission, Vision, Values cards
- Company story with image placeholder
- 6 achievement statistics
- Leadership team (4 members)
- "Why Choose Us" features

**Highlights:**
- 20+ Years Experience
- 500K+ Deliveries
- 250+ Fleet Vehicles
- 99.8% On-Time Delivery

---

### 📦 Services Page
**Features:**
- 6 detailed service cards with features list
- 4-step process flow
- 8 industry sectors served
- Call-to-action section

**Services:**
1. Road Freight
2. Air Freight
3. Sea Freight
4. Warehousing
5. Last-Mile Delivery
6. Logistics Consultancy

---

### 📍 Tracking Page
**Features:**
- Tracking number input
- Sample tracking results
- Visual timeline with checkpoints
- Status indicators
- "How tracking works" section

**Try Sample:**
- Enter: `MGL123456789`
- Click "Track"
- View shipment history

---

### 💰 Quote Request Page
**Features:**
- Two-column layout (benefits + form)
- Contact information, shipment details
- Cargo type dropdown
- Success confirmation message
- FAQ section

**Form Fields:**
- Name, Email, Phone
- Pickup & Destination
- Cargo Type, Weight, Volume
- Delivery Deadline

---

### 📞 Contact Page
**Features:**
- Contact methods (4 cards)
- Contact form
- Business hours
- Google Maps placeholder
- 4 regional offices

**Contact Methods:**
- Phone: +1 (555) 123-4567
- Email: info@magnetlogistics.com
- WhatsApp: Available
- Address: New York HQ

---

## 🎨 Color Scheme Reference

```css
Primary Blue:   #3b82f6  (Buttons, links, accents)
Primary Dark:   #1e3a8a  (Headers, gradients)
Grey:           #64748b  (Text, secondary elements)
Light Grey:     #f8fafc  (Backgrounds, cards)
White:          #ffffff  (Main background)
```

---

## 🔧 Build for Production

When ready to deploy:

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

Files will be in the `dist/` folder, ready for deployment.

---

## 📝 Customization Checklist

Before going live, update:

- [ ] Company name in Navbar/Footer
- [ ] Phone numbers (WhatsApp, Contact pages)
- [ ] Email addresses
- [ ] Physical addresses
- [ ] Service descriptions
- [ ] Team member names and roles
- [ ] Statistics and numbers
- [ ] Social media links
- [ ] Google Maps embed (add API key)
- [ ] Company logo/favicon
- [ ] Meta tags in index.html
- [ ] Form submission endpoints

---

## 🐛 Troubleshooting

### Port Already in Use?
Vite will automatically try the next available port (5174, 5175, etc.)

### Styles Not Loading?
1. Check terminal for errors
2. Refresh browser (Ctrl/Cmd + R)
3. Clear browser cache

### Components Not Showing?
1. Check browser console (F12)
2. Verify all imports in files
3. Check terminal for compilation errors

---

## 📚 File Locations

### To Edit Content:
- **Home**: `src/pages/Home.jsx`
- **About**: `src/pages/About.jsx`
- **Services**: `src/pages/Services.jsx`
- **Contact Info**: `src/components/Footer.jsx`

### To Edit Styles:
- **Global**: `src/index.css`
- **Page-specific**: `src/pages/[PageName].css`
- **Components**: `src/components/[ComponentName].css`

### To Edit SEO:
- **Meta Tags**: `index.html`
- **Title**: `index.html` (line ~8)

---

## ✅ What's Included

- ✅ 6 fully functional pages
- ✅ 4 reusable components
- ✅ Mobile responsive design
- ✅ Smooth animations
- ✅ Form validation
- ✅ SEO optimization
- ✅ WhatsApp integration
- ✅ Live chat widget
- ✅ Professional styling
- ✅ Fast loading (Vite)

---

## 🎉 You're Ready!

The website is complete and running. Navigate through all pages, test features, and customize as needed!

**Development Server:** http://localhost:5174
**Status:** ✅ Running with no errors

---

Need help? Check:
- `README.md` - Full documentation
- `PROJECT_SUMMARY.md` - Detailed feature list
- Browser console (F12) - For any errors

**Happy Coding! 🚀**
