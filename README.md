# 🐕 Billy Coin - Landing Page

Professional landing page for **Billy Coin**, a memecoin created as a tribute to Shibetoshi Nakamoto, the creator of Dogecoin.

## 🚀 Features

- ✨ Modern and professional design
- 📱 Fully responsive
- 🎨 Smooth animations and visual effects
- 🌙 Dark theme with golden accents
- ⚡ Built with React + TypeScript + Vite

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn

## 🛠️ Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

## 🎨 Add the Coin Image

**IMPORTANT:** For the landing page to work correctly, you need to add the coin image.

1. Place the Doge (Billy Coin) image in the `public/` folder
2. Name it as `billy-coin.png` (or update the references in the code)

The image should be at:
```
public/billy-coin.png
```

If your image has a different name or format, update the references in `src/App.tsx` by searching for `/billy-coin.png` and replacing it with the correct name.

## 🚀 Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

## 📦 Production Build

Generate the production version:

```bash
npm run build
```

Files will be generated in the `dist/` folder.

## 🎯 Project Structure

```
billyCoin/
├── public/           # Static files (includes the coin image)
├── src/
│   ├── App.tsx      # Main component with the entire landing page
│   ├── App.css      # Landing page styles
│   ├── index.css    # Global styles
│   └── main.tsx     # Entry point
└── package.json
```

## 📄 Landing Page Sections

1. **Hero Section** - Main presentation with logo and call-to-action
2. **About** - Information about Billy Coin and its purpose
3. **Tokenomics** - Details about token distribution and characteristics
4. **Roadmap** - Development plan in phases
5. **Community** - Social media links
6. **Footer** - Additional information and legal links

## 🎨 Customization

### Colors

Main colors are defined in `src/index.css`:

```css
:root {
  --primary-color: #FFD700;  /* Gold */
  --secondary-color: #FF6B35; /* Orange */
  --accent-color: #4ECDC4;    /* Turquoise */
  --dark-bg: #0a0a0a;         /* Dark background */
}
```

### Content

Edit content directly in `src/App.tsx`:
- Section texts
- Social media links
- Tokenomics information
- Roadmap

## 📝 Notes

- The landing page is production-ready, you just need to add the coin image
- Social media links are placeholders (`#`), update them with your real URLs
- Make sure to update contact and legal information in the footer

## 🤝 Contributions

This project is a tribute to Shibetoshi Nakamoto and the Dogecoin community.

**Much moon, very wow, such honor! 🐕**

---

*Billy Coin - Do Only Good Everyday*
