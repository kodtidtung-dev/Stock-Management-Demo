# ☕ NS Coffee Stock Management System

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-6.15.0-2D3748?style=for-the-badge&logo=prisma)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)

**Modern, Real-time Stock Management System for Coffee Shops**

[🚀 Live Demo](#) | [📸 Screenshots](#-screenshots) | [📖 Documentation](./docs/)

</div>

---

## 🎯 Overview

**NS Stock Management** is a full-stack inventory management system designed specifically for coffee shops and small businesses. Built with modern web technologies, it provides real-time stock tracking, automated alerts, and comprehensive reporting features.

### ✨ Key Features

- 🔐 **Role-Based Access Control** - Separate interfaces for Staff and Owners
- 📊 **Real-Time Dashboard** - Live stock levels with visual indicators
- 📦 **Smart Inventory Tracking** - Automatic low-stock alerts and notifications
- 📱 **Mobile-First Design** - Fully responsive UI for any device
- 🔄 **Background Sync** - Optimistic updates with automatic data synchronization
- 📈 **Analytics & Reports** - Weekly usage reports and trend analysis
- ⚡ **Performance Optimized** - Server-side rendering, caching, and database indexing
- 🌐 **Thai Language Support** - Fully localized interface

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 15.5.2 (App Router)
- **UI Library:** React 19.1.0
- **Styling:** Tailwind CSS v4
- **Forms:** React Hook Form + Zod validation
- **Charts:** Recharts
- **Icons:** Lucide React

### Backend
- **API:** Next.js API Routes (Serverless)
- **Database:** SQLite with Prisma ORM
- **Authentication:** JWT + bcryptjs
- **Session:** Cookie-based authentication

### Performance
- Optimistic UI updates
- Background data synchronization
- API response caching
- Database query optimization with indexes
- Event-driven architecture

---

## 📸 Screenshots

### Owner Dashboard
![Dashboard](./public/screenshots/dashboard.png)
*Real-time overview of stock levels, alerts, and daily usage*

### Staff Stock Update
![Staff View](./public/screenshots/staff-update.png)
*Simple interface for daily stock updates with fraction support*

### Product Management
![Products](./public/screenshots/products.png)
*Complete product catalog with categories and minimum stock levels*

### Mobile Responsive
![Mobile](./public/screenshots/mobile.png)
*Fully responsive design works on all devices*

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/stock-management.git
cd stock-management
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` and configure:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key-here"
NODE_ENV=development
```

4. **Initialize database**
```bash
npx prisma generate
npx prisma db push
```

5. **Seed demo data**
```bash
npm run db:seed
```

6. **Start development server**
```bash
npm run dev
```

7. **Open your browser**
```
http://localhost:3000
```

---

## 🔐 Demo Accounts

Try the live demo with these credentials:

| Role | Username | Password |
|------|----------|----------|
| 👔 Owner | `demo-owner` | `password123` |
| 👨‍💼 Staff | `demo-staff` | `password123` |

---

## 📁 Project Structure

```
stock-management/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   ├── dashboard/         # Owner dashboard
│   │   ├── staff/             # Staff stock update
│   │   ├── products/          # Product management
│   │   ├── stock-history/     # Stock logs history
│   │   └── weekly-report/     # Analytics
│   ├── components/            # Reusable UI components
│   ├── contexts/              # React contexts (Auth)
│   ├── hooks/                 # Custom React hooks
│   └── lib/                   # Utilities and helpers
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Demo data seeding
├── public/                    # Static assets
└── docs/                      # Documentation
```

---

## 🎨 Features in Detail

### For Staff
- ✅ Simple daily stock update interface
- ✅ Category-based filtering
- ✅ Visual progress tracking
- ✅ Fraction input support (1/2, 1/4, etc.)
- ✅ Real-time validation and status indicators
- ✅ Quick navigation to stock history

### For Owners
- ✅ Comprehensive dashboard overview
- ✅ Stock status cards (Total, OK, Low Stock, Out of Stock)
- ✅ Low stock alerts with priority sorting
- ✅ Daily usage tracking
- ✅ Shopping list generation
- ✅ Product and category management
- ✅ User management system
- ✅ Weekly usage reports with charts
- ✅ Stock history with edit capabilities

### Performance Features
- ✅ Optimistic UI updates for instant feedback
- ✅ Background sync for offline-like experience
- ✅ API caching to reduce database load
- ✅ Database indexes for fast queries
- ✅ Event bus for real-time updates
- ✅ Dynamic imports for code splitting

---

## 📚 Available Scripts

```bash
# Development
npm run dev              # Start dev server

# Database
npm run db:seed          # Seed demo data
npm run db:studio        # Open Prisma Studio
npm run db:reset         # Reset & reseed database

# Production
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Deployment
npm run deploy           # Deploy to Vercel
```

---

## 🗄️ Database Schema

### Core Models

- **User** - Staff and Owner accounts with role-based access
- **Category** - Product categories (Beverages, Food, Supplies, etc.)
- **Product** - Inventory items with minimum stock levels
- **StockLog** - Daily stock records with timestamps

See [schema.prisma](./prisma/schema.prisma) for complete schema.

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Configure environment variables
4. Deploy!

```bash
npm run deploy:production
```

For detailed deployment instructions, see [DEPLOYMENT.md](./docs/DEPLOYMENT.md)

---

## 🔧 Configuration

### Environment Variables

```env
# Database
DATABASE_URL="file:./dev.db"              # SQLite file path
DATABASE_URL_OVERRIDE=""                   # Optional connection pooling

# Authentication
JWT_SECRET="your-secret-key-here"          # JWT signing secret

# Environment
NODE_ENV="development"                     # development | production
```

---

## 📖 Documentation

- [Features Guide](./docs/FEATURES.md) - Detailed feature documentation
- [Architecture](./docs/ARCHITECTURE.md) - System design and decisions
- [Deployment Guide](./docs/DEPLOYMENT.md) - How to deploy
- [Setup Guide](./docs/SETUP.md) - Detailed setup instructions

---

## 🤝 Contributing

This is a personal showcase project. However, suggestions and feedback are welcome!

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com
- Portfolio: [yourportfolio.com](https://yourportfolio.com)

---

## 🙏 Acknowledgments

Built with modern web technologies:
- [Next.js](https://nextjs.org/) - React Framework
- [Prisma](https://www.prisma.io/) - Database ORM
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Vercel](https://vercel.com/) - Deployment Platform

---

<div align="center">

**⭐ Star this repository if you find it useful!**

Made with ❤️ for coffee shop owners

</div>
