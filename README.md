# Sabhavath Vinod Kumar - Professional Portfolio Website

An ultra-premium, high-performance portfolio website engineered with **React.js**, **TypeScript**, **Vanilla CSS**, and **Framer Motion**. Optimized for mobile responsiveness, SEO, fast load times, and custom light/dark theme toggles.

---

## 🚀 Key Features

- **Responsive Dual-Avatar Layout**: Automatically shifts the visual avatar card to stack elegantly *below* the introduction text and *above* the bio description on mobile/tablet viewports, while positioning it on the right side on desktop screens.
- **Ultra-Lightweight CSS Engine**: Powered entirely by **Vanilla CSS** inside a structured stylesheet, removing styling framework dependencies, yielding a minified payload of only **22 kB** (a 50%+ size reduction from compiled Tailwind utility files).
- **Direct Mail client Integration**: Submitting the contact form URL-encodes details (Name, Sender Email, Subject, Body) and redirects visitors to launch their local default email client with all fields pre-filled.
- **RAG Chatbot Showcase**: Features a custom case study detailing a "Chat with Website using RAG Pipeline" application, including tokenizers, vector database storage, and a customized Vanilla CSS interface.
- **Interactive Dark Mode**: Features custom transitions and capsule active-indicator states built using custom CSS properties (variables) and React state triggers.
- **Verified CV Downloader**: Configured to serve a verified 407 KB PDF resume from root static assets.

---

## 🛠️ Technology Stack

- **Framework**: React 18 (TypeScript)
- **Bundler**: Vite
- **Styling**: Vanilla CSS (High-contrast grid layouts, CSS custom properties)
- **Animations**: Framer Motion & CSS Keyframes
- **Icons**: React Icons (Feather, BoxIcons)
- **Deployment**: Docker containerization with Nginx staging

---

## 📖 Getting Started

### Local Development

1. **Clone the repository** (or navigate to the workspace directory)
2. **Install node dependencies**:
   ```bash
   npm install
   ```
3. **Launch the Vite development server**:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser to view the portfolio.

### Building for Production

To compile a minified, production-ready static bundle:
```bash
npm run build
```
This generates optimized HTML, CSS, JavaScript, and asset bundles inside the `dist/` directory in under **400ms**.

---

## 🐳 Docker Deployment

The application is containerized utilizing a multi-stage `Dockerfile` and hosted on Nginx.

### 1. Build the Docker Image
```bash
docker build -t vinod-portfolio .
```

### 2. Run the Container
```bash
docker run -d -p 8080:80 --name vinod-portfolio-instance vinod-portfolio
```
The portfolio will now be accessible at [http://localhost:8080](http://localhost:8080).
