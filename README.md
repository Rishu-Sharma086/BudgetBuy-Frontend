# NOVA — AI Shopping Intelligence Dashboard

A premium, dark-themed AI Shopping Assistant frontend built with React + Vite + Tailwind CSS.

---

## 🚀 Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Framer Motion** — animations & transitions
- **Lucide React** — icons
- **Recharts** — data visualization
- **Axios** — API calls

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── Sidebar.jsx           # Navigation sidebar
│   ├── Navbar.jsx            # Top navigation bar
│   ├── HeroSection.jsx       # Hero banner
│   ├── ShoppingForm.jsx      # Budget + items input
│   ├── ProductCard.jsx       # Individual product card
│   ├── AISuggestionPanel.jsx # AI recommendation panel
│   ├── AnalyticsDashboard.jsx# Stats cards
│   ├── ShoppingCharts.jsx    # Recharts visualizations
│   ├── LoadingState.jsx      # Animated loading screen
│   ├── EmptyState.jsx        # Empty placeholder
│   ├── ErrorState.jsx        # Error display
│   └── FutureFeatures.jsx    # Roadmap section
├── pages/
│   └── Dashboard.jsx         # Main dashboard page
├── services/
│   └── shoppingApi.js        # Axios API integration
├── hooks/
│   └── useShoppingOptimizer.js # Custom React hooks
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚙️ Setup & Run

### 1. Install dependencies

```bash
cd ai-shopping-assistant
npm install
```

### 2. Start the dev server

```bash
npm run dev
```

The app will be available at **http://localhost:5173**

### 3. Connect your Spring Boot backend

Make sure your Spring Boot API is running at `http://localhost:8080`.

Expected endpoint:
```
POST http://localhost:8080/api/optimize
```

Request body:
```json
{
  "budget": 2000,
  "items": [
    { "name": "black tshirt", "quantity": 2 },
    { "name": "4kg sugar", "quantity": 1 }
  ]
}
```

Response format:
```json
{
  "totalCost": 1200,
  "suggestion": "AI generated explanation...",
  "selectedItems": [
    {
      "name": "Product Name",
      "price": 499,
      "rating": 4.8,
      "source": "Online",
      "link": "https://...",
      "image": "https://..."
    }
  ]
}
```

> **Note:** If the backend is unavailable, the app automatically falls back to rich demo data so you can preview the full UI.

---

## 🔧 CORS Setup (Spring Boot)

Add this to your Spring Boot config to allow frontend requests:

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*");
    }
}
```

---

## 🏗️ Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder, ready to deploy on Vercel, Netlify, or any static host.

---

## ✨ Features

- **Premium dark theme** with glassmorphism and glow effects
- **Animated product cards** with hover effects
- **AI Suggestion Panel** with violet glow and scan animations
- **Analytics dashboard** with 6 metric cards and progress bars
- **Recharts** — Pie chart, bar charts for budget & ratings
- **Loading shimmer** and multi-step AI processing animation
- **Error handling** with friendly UI
- **Fallback demo data** when API is offline
- **Responsive** — works on mobile, tablet, desktop
- **Future features roadmap** section

---

## 🎨 Design Tokens

| Token | Value |
|-------|-------|
| Primary Cyan | `#22d3ee` |
| Primary Violet | `#8b5cf6` |
| Background | `#050508` |
| Surface | `#0f0f1a` |
| Font Display | Syne |
| Font Body | DM Sans |
| Font Mono | JetBrains Mono |
