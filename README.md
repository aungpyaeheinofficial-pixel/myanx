# MYANX - Myanmar Builders Community

A modern landing page for MYANX, a community platform connecting Myanmar builders across industries.

## Features

- 🎨 Beautiful dark theme with jade and amber accents
- 📱 Fully responsive design
- ✨ Smooth scroll animations
- 🎯 Interactive hover effects
- 🌐 Myanmar language support

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Tech Stack

- React 18
- Vite
- Lucide React (icons)
- CSS-in-JS (inline styles)

## Project Structure

```
myanx/
├── src/
│   ├── MyanxLanding.jsx  # Main landing page component
│   └── main.jsx          # React entry point
├── index.html            # HTML template
├── package.json          # Dependencies
└── vite.config.js        # Vite configuration
```

## Deployment

### Deploy to Vercel

The easiest way to deploy this project is using [Vercel](https://vercel.com):

1. **Install Vercel CLI** (optional):
   ```bash
   npm i -g vercel
   ```

2. **Deploy via CLI**:
   ```bash
   vercel
   ```

3. **Deploy via Vercel Dashboard**:
   - Push your code to GitHub/GitLab/Bitbucket
   - Import your repository in [Vercel Dashboard](https://vercel.com/new)
   - Vercel will auto-detect Vite and configure the build settings
   - Click "Deploy"

The `vercel.json` file is already configured for optimal deployment.

### Environment Variables

No environment variables are required for this project.

## License

MIT
