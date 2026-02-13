# Colin Moy Portfolio - React Version

This is a React conversion of the Colin Moy portfolio website originally built in Webflow.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
html/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   ├── Hero.jsx        # Hero section with title
│   │   ├── About.jsx       # About section
│   │   ├── Portfolio.jsx   # Portfolio grid
│   │   ├── Contact.jsx     # Contact section
│   │   └── SocialIcons.jsx # Social media links
│   ├── App.jsx             # Main app component
│   ├── App.css             # App styles
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
├── package.json
└── README.md
```

## Features

- React 18
- Component-based architecture
- Preserves original Webflow animations and styles
- Responsive design
- SEO optimized with meta tags

## Notes

- The original Webflow CSS and JavaScript are still loaded from CDN to preserve animations
- All data-w-id attributes are preserved for Webflow animation compatibility
- External fonts and assets are loaded from the original CDN sources
