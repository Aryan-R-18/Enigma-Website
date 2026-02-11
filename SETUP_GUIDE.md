# ENIGMA Website - Setup Guide

## ✅ Project Successfully Created!

Your React website has been restructured with separate pages and routing.

## 📁 Project Structure

```
enigma-website/
├── src/
│   ├── components/              # Reusable components
│   │   ├── DotPattern.jsx       # Animated dot background
│   │   ├── Footer.jsx           # Footer component
│   │   ├── GlobalStyles.jsx     # Global CSS styles
│   │   ├── GooeyNavStyles.jsx   # Navigation styles
│   │   ├── Navbar.jsx           # Navigation bar with routing
│   │   ├── ParticleCard.jsx     # Interactive card with particles
│   │   └── ShinyText.jsx        # Animated text component
│   │
│   ├── pages/                   # Page components (routes)
│   │   ├── HomePage.jsx         # Landing page (Hero + Domains + Footer)
│   │   ├── ProjectsPage.jsx     # Projects page
│   │   ├── BlogsPage.jsx        # Blogs page
│   │   └── TeamPage.jsx         # Team page
│   │
│   ├── App.jsx                  # Main app with React Router
│   ├── main.jsx                 # Entry point
│   └── index.css                # Tailwind imports
│
├── public/                      # Static assets
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Quick Start

### 1. Navigate to project folder
```bash
cd enigma-website
```

### 2. Start development server
```bash
npm run dev
```

The site will be available at: **http://localhost:5173**

### 3. Build for production
```bash
npm run build
```

### 4. Preview production build
```bash
npm run preview
```

## 🎯 Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero section + Domains section + Footer |
| `/projects` | Projects | Coming soon page |
| `/blogs` | Blogs | Coming soon page |
| `/team` | Team | Coming soon page |

## 🎨 Features

### Home Page (`/`)
- **Hero Section**: Large "ENIGMA" title with animated dot pattern background
- **Domains Section**: 7 interactive cards showcasing different domains:
  - Web Development
  - Competitive Programming
  - AI/ML
  - App Development
  - UI/UX
  - Game Development
  - Cyber Security
- **Footer**: Copyright information

### Navigation
- Fixed navigation bar at the top
- Smooth gooey animation effect
- Active route highlighting
- Responsive design

### Interactive Elements
- **Particle Effects**: Cards spawn particles on hover
- **3D Tilt**: Cards tilt based on mouse position
- **Glow Effects**: Border glow follows mouse cursor
- **Animated Dots**: Background dots react to mouse proximity
- **Shiny Text**: Animated gradient text effect

## 🛠️ Technologies

- **React 18** - UI library
- **React Router DOM 6** - Client-side routing
- **Framer Motion 11** - Animation library
- **Lucide React** - Icon library
- **Tailwind CSS 3** - Utility-first CSS
- **Vite 5** - Build tool

## 📝 Next Steps

### To add content to "Coming Soon" pages:

1. **Projects Page** - Edit `src/pages/ProjectsPage.jsx`
2. **Blogs Page** - Edit `src/pages/BlogsPage.jsx`
3. **Team Page** - Edit `src/pages/TeamPage.jsx`

### To add more routes:

1. Create a new page component in `src/pages/`
2. Import it in `src/App.jsx`
3. Add a new `<Route>` in the `<Routes>` component
4. Add a navigation link in `src/components/Navbar.jsx`

## 🎨 Customization

### Colors
Edit the gradient colors in:
- `src/pages/HomePage.jsx` - Hero title gradient
- `src/components/GlobalStyles.jsx` - Card hover colors
- `src/components/DotPattern.jsx` - Dot colors

### Fonts
The project uses "Metal Mania" font from Google Fonts. To change:
- Edit the `@import` in `src/components/GlobalStyles.jsx`

### Layout
Adjust the bento grid layout in:
- `src/components/GlobalStyles.jsx` - Look for `.card-grid` media queries

## 🐛 Troubleshooting

### Port already in use
If port 5173 is busy, Vite will automatically use the next available port.

### Build errors
Make sure all dependencies are installed:
```bash
npm install
```

### Styling not working
Ensure Tailwind is properly configured and `index.css` imports are present.

## 📦 Dependencies

All dependencies are already installed. If you need to reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

## 🎉 You're All Set!

Run `npm run dev` and start building your ENIGMA website!
