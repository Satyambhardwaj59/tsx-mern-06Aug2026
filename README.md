# 🚀 Star Wars Explorer


A modern, feature-rich Star Wars universe explorer built with Next.js 14, TypeScript, and Tailwind CSS. Browse through characters, planets, starships, vehicles, species, and films from the Star Wars API with a beautiful dark theme interface.

# Production URL: 
```bash

https://tsx-mern-06-aug2026-nu.vercel.app/

``` 


## 📋 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📦 Installation](#-installation)
- [🚀 Usage](#-usage)
- [📁 Project Structure](#-project-structure)
- [🎯 Features Breakdown](#-features-breakdown)
- [👋 Contact ](#-contact)

## ✨ Features

### Core Features
- **🔐 JWT Authentication** - Mock authentication with login/logout functionality
- **📱 Dynamic Content Types** - Browse 6 different Star Wars categories:
  - 👤 People (Characters)
  - 🪐 Planets
  - 🚀 Starships
  - 🚗 Vehicles
  - 🧬 Species
  - 🎬 Films

- **🔍 Search & Filters** - Real-time search with multiple filter options
- **📄 Pagination** - Smooth pagination with page navigation
- **🎴 Interactive Cards** - Beautiful cards with hover animations and species-based colors
- **📋 Modal Details** - Comprehensive information display in modals
- **⚡ Loading States** - Animated loaders for better UX
- **🔄 Error Handling** - Graceful error states with retry options



## 🛠️ Tech Stack

### Frontend
- **[Next.js](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety and better developer experience
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Axios](https://axios-http.com/)** - HTTP client for API requests
- **[Lucide Icons](https://lucide.dev/)** - Beautiful, consistent icons

### State Management
- **React Context API** - Authentication state management
- **Local Storage** - Persistent authentication tokens

### API
- **[SWAPI](https://swapi.info/)** - Star Wars API
- **RESTful endpoints** for all data types

## 📦 Installation


### Step 1: Clone the Repository
```bash
git clone https://github.com/Satyambhardwaj59/tsx-mern-06Aug2026
cd tsx-mern-06Aug2026

```

### Step 2: Install Dependencies

```bash
npm install

```

### Step 3: Run Development Server

```bash
npm run dev

```

## Open http://localhost:3000 to view the application.


# 🚀 Usage

## Login
- Navigate to the login page
- Enter any username and password (mock authentication)
- Click "Sign In"
- You'll be redirected to the main dashboard

## Browsing Content
- Use the dropdown menu to select a category (People, Planets, etc.)
- Browse through the grid of items
- Use the search bar to find specific items
- Apply filters to narrow down results
- Click on any card to view detailed information

## Navigation
- Pagination: Use the footer controls to navigate between pages
- Search: Type in the search bar for real-time filtering
- Filters: Click the filter icon to show/hide filter options
- Logout: Click the logout button to end your session

---

# 📁 Project Structure

```text
star-wars-explorer/
├── app/
│   ├── login/
│   │   └── page.tsx           # Login page
│   ├── layout.tsx             # Root layout with AuthProvider
│   ├── page.tsx               # Home page with protected route
│   └── globals.css            # Global styles
├── components/
│   ├── Card.tsx               # Character/Item card component
│   ├── ErrorState.tsx         # Error display component
│   ├── Footer.tsx             # Pagination footer
│   ├── Grid.tsx               # Grid layout for items
│   ├── Loader.tsx             # Loading spinner
│   ├── Modal.tsx              # Detailed view modal
│   ├── Navbar.tsx             # Navigation bar
│   └── ProtectedRoute.tsx     # Route protection wrapper
├── context/
│   └── AuthContext.tsx        # Authentication context
├── types/
│   └── starwars.ts            # TypeScript interfaces
├── utils/
│   └── colorUtils.ts          # Color mapping utilities
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── README.md

```

---

# 📬 Contact

If you have any questions, suggestions, or feedback, feel free to reach out.

- **Name:** Satyam Kumar
- **Email:** satyambhardwaj59@gmail.com
- **GitHub:** https://github.com/Satyambhardwaj59
- **LinkedIn:** https://www.linkedin.com/in/satyam-kumar-297a3b27b/

You can also open an issue in this repository for bug reports or feature requests.

--- 