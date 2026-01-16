# JIREH Healthcare Website

A modern React application for JIREH Healthcare, converted from HTML designs with Tailwind CSS and Framer Motion animations.

## Features

- ✨ **Framer Motion Animations**: Smooth, eye-catching transitions and animations throughout
- 🎨 **Tailwind CSS**: Modern, responsive design system
- 🌙 **Dark Mode Support**: Full dark mode implementation
- 📱 **Responsive Design**: Mobile-first approach
- ⚡ **React Router**: Client-side routing for seamless navigation
- 🎯 **Component-Based Architecture**: Reusable, maintainable components

## Tech Stack

- React 19
- Vite
- Tailwind CSS v4
- Framer Motion
- React Router DOM
- Material Symbols Icons

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx    # Shared navigation component
│   └── Footer.jsx        # Shared footer component
├── pages/
│   ├── HomePage.jsx      # Homepage with hero section
│   ├── HMSProductPage.jsx # Hospital Management System product page
│   └── FeaturesPage.jsx  # Features and How It Works page
├── App.jsx               # Main app component with routing
├── main.jsx             # Entry point
└── index.css            # Global styles and Tailwind config
```

## Available Routes

- `/` - Homepage
- `/hms` - HMS Product Detail Page
- `/features` - Features and How It Works Page

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Design System

### Colors

- Primary: `#13b6ec`
- Primary Dark: `#0ea5d7`
- Background Light: `#ffffff`
- Background Dark: `#0f172a`

### Typography

- Font Family: Manrope (Google Fonts)
- Material Symbols Outlined for icons

## Animations

The application uses Framer Motion for:

- Page transitions
- Scroll-triggered animations
- Hover effects
- Stagger animations for lists
- Floating elements
- Marquee effects

## Notes

- All HTML designs have been converted to React components
- Framer Motion animations are implemented throughout
- Dark mode is fully supported
- Components are responsive and mobile-friendly
