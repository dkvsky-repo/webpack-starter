# Webpack Starter Kit

A modern Webpack development setup with React, Tailwind CSS, Sass, and comprehensive tooling.

## 🚀 Features

- **Webpack 5** - Modern module bundler with hot reload
- **React** - Component-based UI library
- **Tailwind CSS v4** - Utility-first CSS framework with PostCSS
- **Sass/SCSS** - CSS preprocessor for enhanced styling
- **Babel** - JavaScript transpilation for modern syntax
- **ESLint** - JavaScript linting with modern configuration
- **Stylelint** - CSS/SCSS linting
- **PostCSS** - CSS processing with autoprefixer and preset-env
- **Hot Module Replacement** - Live reloading during development

## 📁 Project Structure

```
learning-webpack/
├── src/
│   ├── images/           # Image assets
│   ├── styles/           # CSS/SCSS files
│   │   ├── styles.css    # Main CSS with Tailwind imports
│   │   └── styles.scss   # Sass styles and variables
│   ├── App.jsx           # React component
│   ├── index.html        # HTML template
│   ├── index.js          # Main entry point
│   └── index.jsx         # React entry point
├── dist/                 # Build output (generated)
├── webpack.config.mjs    # Webpack configuration
├── postcss.config.mjs    # PostCSS configuration
├── tailwind.config.mjs   # Tailwind CSS configuration
├── eslint.config.js      # ESLint configuration
├── .stylelintrc.json     # Stylelint configuration
└── package.json          # Dependencies and scripts
```

## 🛠️ Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start development server:**

   ```bash
   npm start
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## 📜 Available Scripts

- `npm start` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run lint` - Run all linters (JavaScript + CSS)
- `npm run lint:js` - Run ESLint on JavaScript files
- `npm run lint:css` - Run Stylelint on CSS/SCSS files

## 🎨 Styling

### Tailwind CSS

The project uses Tailwind CSS v4 with the new PostCSS plugin. Import in your CSS:

```css
@import "tailwindcss";
```

### Sass/SCSS

Custom styles are written in `src/styles/styles.scss` with variables and mixins:

```scss
$primary-background-color: #fafafa;

body {
  background: $primary-background-color;
}
```

### CSS Processing Chain

1. **Sass Loader** - Compiles SCSS to CSS
2. **PostCSS Loader** - Processes with Tailwind and autoprefixer
3. **CSS Loader** - Resolves imports and URLs
4. **Style Loader** - Injects styles into DOM

## 🖼️ Assets

Images are processed through Webpack's asset/resource loader:

```javascript
import logoImage from "./images/logo.png";
```

Images are automatically:

- Copied to `dist/images/` with cache-busting hashes
- Optimized for production builds
- Available as imported URLs in JavaScript

## 🔧 Configuration

### Webpack

- Development server on port 3100
- Hot module replacement enabled
- HTML template processing
- Asset optimization

### Linting

- **ESLint** - Modern flat config with browser globals
- **Stylelint** - Standard config with SCSS support
- Configured for Tailwind CSS and modern import syntax

### Environment Variables

Access environment variables in your code:

```javascript
console.log("API Endpoint:", process.env.API_URL);
```

## 🚀 Deployment

Build the project for production:

```bash
npm run build
```

The `dist/` folder contains optimized files ready for deployment.

## 🤝 Contributing

1. Run linting before committing: `npm run lint`
2. Follow the existing code style
3. Test your changes with `npm start`

---

Built with ❤️ and modern web technologies
