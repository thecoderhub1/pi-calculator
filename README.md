# Pi Value Calculator (22/7) - React Edition

A stunning, real-time React web application that continuously calculates the value of 22/7 with increasing precision. Features a bold, monochromatic black and white design inspired by premium editorial layouts.

## 🎨 Design Philosophy

This application features a **monochromatic theme** with:
- **Bold black and white color palette** - Inspired by high-end editorial design
- **Strong typography** - Large, impactful headings with outline text effects
- **Minimalist aesthetic** - Clean layouts with strategic use of negative space
- **Premium feel** - Sophisticated animations and hover effects

## 🌟 Features

- **Continuous Calculation**: Watch as precision increases in real-time
- **Beautiful Monochrome UI**: Bold black and white design with elegant animations
- **Interactive Controls**: Pause, reset, and adjust calculation speed (1x, 2x, 5x, 10x)
- **Real-time Statistics**: Track digits calculated, runtime, and calculations per second
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Vercel Ready**: Optimized for seamless deployment on Vercel

## 💻 Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool and dev server
- **CSS3** - Custom styling with animations and transitions
- **Vanilla JavaScript** - No additional dependencies

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
```bash
cd "d:\PI value finder"
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and visit `http://localhost:5173`

## 📦 Build for Production

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 🌐 Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect the Vite configuration
5. Click "Deploy"

Your app will be live in seconds!

## 🎮 How to Use

- **Pause/Resume**: Click to halt or resume the continuous calculation
- **Reset**: Return to initial state with 14 digits of precision
- **Speed Control**: Cycle through calculation speeds (1x → 2x → 5x → 10x)
- **Watch**: Observe the value grow in precision over time

## 🔢 Mathematics

The application calculates 22/7 using long division to arbitrary precision:

- **Fraction**: 22 ÷ 7
- **Decimal**: 3.142857142857...
- **Repeating Pattern**: 142857

This is a famous rational approximation of π (pi), accurate to about 2 decimal places.

## 🎨 Design Inspiration

The monochromatic black and white theme draws inspiration from:
- Premium editorial design
- Bold typography trends
- Minimalist luxury branding
- High-contrast web experiences

## 📁 Project Structure

```
d:\PI value finder\
├── src/
│   ├── App.jsx          # Main React component
│   ├── App.css          # Component styles
│   ├── index.css        # Global styles and theme
│   └── main.jsx         # React entry point
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── vercel.json          # Vercel deployment config
└── package.json         # Dependencies and scripts
```

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari  
- Edge
- Opera

## 📄 License

MIT License - Feel free to use and modify!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

Built with React • Styled with Pure CSS • Deployed on Vercel
