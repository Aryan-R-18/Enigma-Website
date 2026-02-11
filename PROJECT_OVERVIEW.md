# ENIGMA Website - Project Overview

## 🎯 What Changed?

Your original single-page application has been restructured into a **multi-page application** with proper routing.

### Before (Single Page)
```
- Everything in one App.jsx file
- Sections with IDs (home, domains, blogs, team, contact)
- Scroll-based navigation
```

### After (Multi-Page with Routing)
```
✅ Separate page components
✅ React Router for navigation
✅ Clean component structure
✅ Reusable components
✅ Better organization
```

## 📄 Page Breakdown

### 1. Home Page (`/`)
**File**: `src/pages/HomePage.jsx`

**Contains**:
- Hero section with animated ENIGMA title
- Animated dot pattern background
- Domains section (7 interactive cards)
- Footer

**What you see**:
- Large metallic "ENIGMA" text
- Tagline: "The official web and coding cell of VSSUT Burla"
- 7 domain cards in a bento grid layout
- Each card has particle effects and 3D tilt on hover

---

### 2. Projects Page (`/projects`)
**File**: `src/pages/ProjectsPage.jsx`

**Current state**: Coming Soon placeholder

**To customize**: Replace the content in this file with your projects showcase

---

### 3. Blogs Page (`/blogs`)
**File**: `src/pages/BlogsPage.jsx`

**Current state**: Coming Soon placeholder

**To customize**: Add your blog listing or blog content here

---

### 4. Team Page (`/team`)
**File**: `src/pages/TeamPage.jsx`

**Current state**: Coming Soon placeholder

**To customize**: Add team member cards, profiles, etc.

---

## 🧩 Reusable Components

### Navigation
**File**: `src/components/Navbar.jsx`
- Fixed at top of page
- Links to all routes
- Gooey animation effect
- Active route highlighting

### Footer
**File**: `src/components/Footer.jsx`
- Copyright information
- Appears on all pages

### DotPattern
**File**: `src/components/DotPattern.jsx`
- Animated background with dots
- Reacts to mouse movement
- Wave animation effect

### ParticleCard
**File**: `src/components/ParticleCard.jsx`
- Interactive card component
- Particle spawn on hover
- 3D tilt effect
- Glow border effect

### ShinyText
**File**: `src/components/ShinyText.jsx`
- Animated gradient text
- Customizable colors and speed

### Styles
- `GlobalStyles.jsx` - Card styles, grid layout
- `GooeyNavStyles.jsx` - Navigation animations

---

## 🎨 Design Features

### Animations
1. **Dot Pattern**: Background dots that glow and scale near cursor
2. **Particles**: Spawn and float away on card hover
3. **3D Tilt**: Cards rotate based on mouse position
4. **Glow Border**: Radial gradient follows cursor
5. **Shiny Text**: Gradient animation on text
6. **Gooey Nav**: Smooth blob animation on navigation

### Color Scheme
- **Primary**: Gold/Yellow (#FFD700, #bf953f, #b38728)
- **Background**: Black (#000000)
- **Text**: White (#ffffff), Gray shades
- **Accents**: Green on hover (#4ade80)

### Typography
- **Display Font**: Metal Mania (Google Fonts)
- **Body Font**: System fonts

---

## 🔄 How Routing Works

```jsx
// App.jsx structure
<Router>
  <Navbar />  {/* Shows on all pages */}
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/projects" element={<ProjectsPage />} />
    <Route path="/blogs" element={<BlogsPage />} />
    <Route path="/team" element={<TeamPage />} />
  </Routes>
</Router>
```

**Navigation Flow**:
1. User clicks link in Navbar
2. React Router changes URL
3. Corresponding page component renders
4. No page reload (SPA behavior)

---

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (1 column grid)
- **Tablet**: 768px - 1024px (2 column grid)
- **Desktop**: > 1024px (4 column bento grid)

### Mobile Optimizations
- Navbar hidden on mobile (can be enhanced with hamburger menu)
- Text sizes scale down
- Grid adapts to single column
- Touch-friendly card interactions

---

## 🚀 Development Workflow

### 1. Start Dev Server
```bash
npm run dev
```
- Hot reload enabled
- Changes reflect instantly
- Console shows errors

### 2. Make Changes
- Edit files in `src/`
- Save and see changes immediately
- Check browser console for errors

### 3. Build for Production
```bash
npm run build
```
- Creates optimized bundle in `dist/`
- Minifies code
- Ready for deployment

### 4. Preview Production Build
```bash
npm run preview
```
- Test production build locally
- Verify everything works

---

## 📦 File Sizes (Production Build)

```
dist/index.html                   0.46 kB
dist/assets/index-[hash].css     11.64 kB
dist/assets/index-[hash].js     186.11 kB
```

**Total**: ~198 KB (60 KB gzipped)

---

## 🎯 Quick Customization Guide

### Change Hero Title
**File**: `src/pages/HomePage.jsx`
```jsx
<span>ENIGMA</span>  // Change this text
```

### Change Tagline
**File**: `src/pages/HomePage.jsx`
```jsx
<ShinyText text="Your new tagline here" />
```

### Add/Remove Domains
**File**: `src/pages/HomePage.jsx`
```jsx
const domains = [
  { title: "New Domain", desc: "Description", Icon: YourIcon },
  // Add more domains here
];
```

### Change Colors
**File**: `src/components/GlobalStyles.jsx`
```css
--glow-color: 220, 220, 220;  /* Change glow color */
```

### Add New Route
1. Create page: `src/pages/NewPage.jsx`
2. Import in `src/App.jsx`
3. Add route: `<Route path="/new" element={<NewPage />} />`
4. Add nav link in `src/components/Navbar.jsx`

---

## 🎉 Ready to Go!

Your ENIGMA website is fully set up with:
- ✅ Separate pages with routing
- ✅ Interactive animations
- ✅ Responsive design
- ✅ Clean code structure
- ✅ Production-ready build

**Start developing**: `npm run dev`
