# Tailwind CSS Demo Project

A modern, interactive demo showcasing Tailwind CSS utilities with Parcel bundler. This project demonstrates responsive design, component styling, animations, and interactive elements.

## 🚀 Features

- **Responsive Design** - Mobile-first approach with responsive grid layouts
- **Interactive Components** - Buttons, forms, modals, and notifications
- **Modern UI Elements** - Cards, progress bars, statistics, and animations
- **Form Validation** - Client-side validation with user feedback
- **Modal System** - Accessible modal with keyboard navigation
- **Smooth Animations** - CSS transitions and custom animations
- **Clean Architecture** - Organized HTML, CSS, and JavaScript

## 📦 Tech Stack

- **Tailwind CSS** - Utility-first CSS framework
- **Parcel** - Zero-configuration build tool
- **PostCSS** - CSS processing with autoprefixer
- **Vanilla JavaScript** - No frameworks, pure JS interactions

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Quick Start

1. **Clone or download the project**
   ```bash
   cd test-tailwind
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:1234`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Alias for `npm run dev`

## 📁 Project Structure

```
test-tailwind/
├── src/
│   ├── index.html          # Main HTML file
│   ├── styles.css          # Tailwind directives + custom styles
│   └── script.js           # Interactive JavaScript
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
└── README.md              # Project documentation
```

## 🎨 Components Showcase

### 1. **Header Section**
- Gradient background with hero text
- Responsive typography

### 2. **Feature Cards**
- Grid layout (responsive: 1 col mobile, 3 cols desktop)
- Icon circles with numbers
- Shadow effects and hover states

### 3. **Interactive Buttons**
- Multiple color variants (red, green, purple)
- Hover effects with smooth transitions
- Click feedback with notifications

### 4. **Contact Form**
- Two-column responsive layout
- Form validation with error handling
- Focus states and accessibility features
- Success/error notifications

### 5. **Modal Component**
- Backdrop overlay with blur effect
- Keyboard navigation (ESC to close)
- Click-outside-to-close functionality
- Smooth animations

### 6. **Statistics & Progress**
- Animated statistics counters
- Progress bars with different colors
- Scroll-triggered animations

## 🎯 Tailwind Utilities Demonstrated

### Layout
- `container`, `mx-auto` - Centered containers
- `grid`, `md:grid-cols-3` - Responsive grid systems
- `flex`, `items-center`, `justify-between` - Flexbox utilities

### Typography
- `text-3xl`, `font-bold` - Font sizes and weights
- `text-gray-600`, `text-blue-600` - Color utilities
- `leading-relaxed` - Line height control

### Spacing
- `p-8`, `px-4`, `py-6` - Padding utilities
- `mb-4`, `mt-8`, `space-y-4` - Margin and spacing

### Colors & Backgrounds
- `bg-blue-600`, `hover:bg-blue-700` - Background colors
- `text-white`, `text-gray-700` - Text colors
- `border-gray-300` - Border colors

### Effects
- `shadow-lg`, `shadow-md` - Box shadows
- `rounded-lg`, `rounded-full` - Border radius
- `transition`, `duration-300` - Smooth transitions

### Interactive States
- `hover:`, `focus:`, `active:` - State variants
- `focus:ring-2`, `focus:ring-blue-500` - Focus rings
- `transform`, `hover:scale-105` - Transform utilities

## 🔧 Customization

### Adding New Colors
Edit `tailwind.config.js`:
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'custom-blue': '#1e40af',
        'custom-green': '#059669',
      }
    }
  }
}
```

### Custom Animations
Add to `src/styles.css`:
```css
@keyframes slideIn {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

.slide-in {
  animation: slideIn 0.5s ease-out;
}
```

## 📱 Responsive Breakpoints

- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

### Deployment Options
- **Netlify** - Drag and drop the `dist` folder
- **Vercel** - Connect your Git repository
- **GitHub Pages** - Upload the `dist` contents
- **Any static hosting** - Upload the `dist` folder

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for learning and development.

## 🔗 Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Parcel Documentation](https://parceljs.org/docs/)
- [PostCSS Documentation](https://postcss.org/)

---

**Happy coding!** 🎉
