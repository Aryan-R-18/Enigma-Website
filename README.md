# ENIGMA VSSUT Website

The official web and coding cell of VSSUT Burla.

## Project Structure

```
enigma-website/
├── src/
│   ├── components/          # Reusable components
│   │   ├── DotPattern.jsx
│   │   ├── Footer.jsx
│   │   ├── GlobalStyles.jsx
│   │   ├── GooeyNavStyles.jsx
│   │   ├── Navbar.jsx
│   │   ├── ParticleCard.jsx
│   │   └── ShinyText.jsx
│   ├── pages/              # Page components
│   │   ├── HomePage.jsx    # Landing + Domains + Footer
│   │   ├── ProjectsPage.jsx
│   │   ├── BlogsPage.jsx
│   │   └── TeamPage.jsx
│   ├── App.jsx             # Main app with routing
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js
```

## Features

- **Separate Routes**: Home, Projects, Blogs, Team
- **Home Page**: Includes hero section with animated dot pattern, domains section with interactive cards, and footer
- **Animated Navigation**: Gooey navigation bar with smooth transitions
- **Interactive Cards**: Particle effects and 3D tilt on hover
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Installation

```bash
cd enigma-website
npm install
```

## Development

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## Build

```bash
npm run build
```

## Technologies Used

- React 19
- React Router DOM
- Framer Motion
- Lucide React (Icons)
- Tailwind CSS
- Vite

## Routes

- `/` - Home page (Hero + Domains + Footer)
- `/projects` - Projects page (Coming Soon)
- `/blogs` - Blogs page (Coming Soon)
- `/team` - Team page (Coming Soon)
