# MAISON SOYE - Luxury Perfume Store

## Project Overview

**MAISON SOYE** is a sophisticated luxury perfume e-commerce website built with HTML, CSS, and JavaScript. The brand motto is **"Luxury Without Effort"** – offering an elegant, user-friendly platform for discovering and purchasing premium fragrances.

This project showcases a modern, responsive web application with multiple pages, interactive features, and a curated collection of luxury perfumes.

---

## 📁 Project Structure

```
Ift203 Project/
├── index.html              # Home page - landing page with hero section
├── collections.html        # Product collections with filtering
├── shop.html              # Order/shopping interface
├── about.html             # About the brand and company story
├── contact.html           # Contact form and company information
├── style.css              # All styling and responsive design
├── script.js              # JavaScript functionality
└── assets/                # Images and media files
    ├── logo image.png     # MAISON SOYE brand logo
    ├── Amber heritage perf.jpeg
    ├── Blossom sorbet perf.jpeg
    ├── Blush gardenia perf.jpeg
    ├── Crismon safron.jpeg
    ├── Desert silk perf.jpeg
    ├── Faceted crystal perf.png
    ├── Gilded cedar perf.jpeg
    ├── Golden bark.jpeg
    ├── lumere rose.jpeg
    ├── Orchid noir perf.jpeg
    ├── Oud midnight perf.jpeg
    ├── Royal sandalwood.jpeg
    ├── Velvet Gossamer perf.jpeg
    └── velvet oud perf.jpeg
```

---

## 📄 File Descriptions

### HTML Pages

#### **index.html** - Home Page
- **Purpose**: Landing page and main entry point for the website
- **Key Features**:
  - Header with MAISON SOYE logo and brand name
  - Navigation menu with links to all pages
  - Hero section with tagline and call-to-action button
  - Responsive navigation with hamburger menu for mobile
  - Footer with copyright information

#### **collections.html** - Product Collections
- **Purpose**: Showcase all perfume collections with filtering capabilities
- **Key Features**:
  - Display of fragrance products organized by collection
  - Filter system by fragrance type (Floral Essence, Woody Sophistication, etc.)
  - Product cards with images and descriptions
  - Interactive filtering functionality
  - Responsive grid layout for various screen sizes

#### **shop.html** - Order/Shopping Interface
- **Purpose**: Shopping and ordering platform for customers
- **Key Features**:
  - Product selection and ordering interface
  - Shopping functionality
  - Order management
  - Integration with collections data

#### **about.html** - About Us Page
- **Purpose**: Tell the brand story and company information
- **Key Features**:
  - Company origin story (Founded in 2024)
  - Brand philosophy and mission
  - Information about the fragrance craftsmanship
  - Company values and commitment to customers

#### **contact.html** - Contact Page
- **Purpose**: Enable customer communication and inquiries
- **Key Features**:
  - Contact form for customer inquiries
  - Company contact information
  - Get in touch section
  - Responsive contact interface

### Styling & Scripting

#### **style.css** - Stylesheet
- **Purpose**: All visual styling and layout for the website
- **Key Features**:
  - Responsive design (mobile, tablet, desktop)
  - Luxury-themed color palette (golds, browns, creams)
  - Professional typography
  - Navigation styling including hamburger menu
  - Product card layouts and filtering animations
  - Form styling
  - Footer and header styling

#### **script.js** - JavaScript Functionality
- **Purpose**: Interactive functionality and dynamic behavior (~730 lines)
- **Key Features**:
  - **Hamburger Menu**: Mobile navigation toggle with smooth transitions
  - **Navigation Management**:
    - Menu open/close functionality
    - Close menu on link click
    - Close menu on outside click
    - Close menu on Escape key
  - **Active Link Tracking**: Highlights current page in navigation
  - **Keyboard Navigation**: Arrow keys to navigate menu items
  - **Accessibility**: ARIA attributes for screen readers
  - **Console Logging**: Debug mode for development
  - **Event Handling**: Click, keyboard, and focus management
  - **DOM Manipulation**: Dynamic page state management

### Assets

#### **assets/** - Media Directory
- **Logo**: `logo image.png` - MAISON SOYE brand logo
- **Product Images**: 14 high-quality perfume product images
  - Fragrance types include: floral, woody, fruity, and oriental scents
  - Professional product photography for e-commerce
  - Used throughout collections and shop pages

---

## 🎨 Design & Branding

### Brand Identity
- **Name**: MAISON SOYE
- **Tagline**: "Luxury Without Effort"
- **Target Market**: Luxury fragrance consumers
- **Design Philosophy**: Elegant, sophisticated, accessible

### Color Palette
- **Primary**: Gold/Bronze tones (#a67c52, similar warm metallics)
- **Secondary**: Cream and neutral backgrounds
- **Accents**: Rich earth tones
- **Typography**: Professional serif fonts (Playfair Display) for headings

### Responsive Design
- Mobile-first approach
- Hamburger menu for small screens
- Flexible grid layouts
- Touch-friendly interface
- Optimized for all device sizes

---

## 🚀 Key Features

### 1. **Responsive Navigation**
- Hamburger menu button for mobile devices
- Smooth menu toggle animations
- Keyboard-accessible navigation
- Active link highlighting
- Closes on link click or outside click

### 2. **Product Collections**
- Organized by fragrance type (Floral, Woody, Oriental, etc.)
- Filter buttons for easy browsing
- Product cards with images
- Information display for each fragrance

### 3. **E-commerce Functionality**
- Shop page for browsing products
- Order interface
- Product selection
- Professional presentation

### 4. **Accessibility**
- ARIA labels for screen readers
- Keyboard navigation support
- Semantic HTML structure
- Alt text for images
- Proper heading hierarchy

### 5. **User Experience**
- Hero sections on main pages
- Clear call-to-action buttons
- Contact forms for inquiries
- About page for brand storytelling
- Footer with copyright info

---

## 📱 How to Use

### Viewing the Website

1. **Open the site**: Start with `index.html` in a web browser
2. **Navigation**: Use the menu to navigate between pages:
   - **Home** - Landing page
   - **Collections** - Browse fragrance collections
   - **Order** - Shop and order products
   - **About Us** - Learn about MAISON SOYE
   - **Contact** - Send inquiries or feedback

3. **Mobile Experience**: Click the hamburger menu (☰) on smaller screens
4. **Filtering**: On Collections page, use filter buttons to refine products

### Development

#### Requirements
- No backend server required
- Works with any modern web browser
- HTML5 compatible
- CSS3 support required for styling
- JavaScript enabled for interactive features

#### Running Locally
```bash
# Option 1: Direct file opening
# Simply open index.html in your browser

# Option 2: Using a local server (recommended)
# Python 3:
python -m http.server 8000

# Node.js (using http-server):
npx http-server
```

#### Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🛠️ Technical Details

### HTML5 Structure
- Semantic HTML5 elements
- Proper meta tags for viewport and charset
- Accessibility attributes (ARIA)
- Structured header, nav, main, footer elements

### CSS3 Features
- Flexbox and Grid layouts
- Media queries for responsiveness
- Transitions and animations
- Custom properties (CSS variables)
- Professional typography hierarchy

### JavaScript Functionality
- Vanilla JavaScript (no frameworks)
- Event-driven architecture
- DOM manipulation
- Event delegation
- Window event listeners
- Element classList manipulation

### Performance Considerations
- Optimized image assets
- Efficient CSS selectors
- Minimal JavaScript dependencies
- Client-side only (no server calls)
- Fast load times

---

## 📊 Perfume Collection Categories

The store features fragrances organized by type:

- **Floral Essence**: Light, romantic, feminine fragrances
  - Blush Gardenia
  - Blossom Sorbet
  - Lumiere Rose
  
- **Woody Sophistication**: Deep, warm, masculine fragrances
  - Gilded Cedar
  - Oud Midnight
  - Royal Sandalwood
  - Velvet Oud

- **Oriental/Amber**: Rich, sensual fragrances
  - Amber Heritage
  - Velvet Gossamer
  - Orchid Noir

- **Fruity & Citrus**: Fresh, energetic fragrances
  - Blossom Sorbet
  - Desert Silk
  - Crismon Saffron

- **Luxury Collections**:
  - Faceted Crystal
  - Golden Bark

---

## 🎯 Future Enhancement Opportunities

- Add product detail pages
- Implement shopping cart functionality
- Add user account system
- Payment processing integration
- Customer reviews and ratings
- Email subscription feature
- Live chat support
- Fragrance recommendation quiz
- Blog or fragrance education section
- Social media integration
- Analytics tracking

---

## 📝 Notes for Developers

### Code Organization
- **script.js**: All JavaScript is contained in one file with clear sections and comments
- **style.css**: All styling is in one stylesheet with organized sections
- **HTML Files**: Each page has consistent structure with header, nav, main content, footer

### Debugging
- Console logging enabled in `script.js` for development
- Check browser console for navigation debugging messages
- ARIA attributes help validate accessibility

### Customization Tips
- Update logo in `assets/logo image.png`
- Modify colors in `style.css`
- Add new products by updating HTML and adding images
- Adjust responsive breakpoints in media queries

---

## 📄 License & Credits

**Project**: IFT203 Project  
**Brand**: MAISON SOYE - "Luxury Without Effort"  
**Year**: 2026  

---

## 📧 Contact & Support

For inquiries or support, visit the **Contact** page on the website for communication channels and company information.

---

**Last Updated**: January 18, 2026  
**Status**: Active Development
