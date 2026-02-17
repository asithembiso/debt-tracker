# Quick Start Guide

Get your Debt Tracker up and running in minutes!

## Prerequisites
- Node.js (v18+)
- MongoDB (local or MongoDB Atlas account)

## Installation (3 Commands)

```bash
# 1. Install all dependencies
npm run install-all

# 2. Set up environment variables
# Copy .env.example files and configure them
cd server && cp .env.example .env
cd ../client && cp .env.example .env

# 3. Start the application
cd ..
npm run dev
```

## Environment Setup

### server/.env
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/debt-tracker
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

### client/.env
```env
VITE_API_URL=http://localhost:5000
```

## Access the App

Open your browser to: **http://localhost:5173**

## First Steps

1. **Try Guest Mode** - Click "Continue as Guest" to test without signing up
2. **Add a Debt** - Add your first debt with balance, interest rate, and minimum payment
3. **Analyze Strategies** - Go to Strategy Analyzer to see Snowball vs Avalanche methods
4. **Sign Up** (optional) - Create an account to save data across devices

## Features at a Glance

### Guest Mode
- ✅ Add unlimited debts
- ✅ Analyze payoff strategies
- ✅ Interactive visualizations
- ✅ Local storage (browser only)

### Registered Account
- ✅ All guest features
- ✅ Cloud sync across devices
- ✅ Export to CSV/Excel
- ✅ Secure authentication
- ✅ Data persistence

## Common Issues

**MongoDB not running?**
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

**Port 5000 already in use?**
Change PORT in `server/.env` to 5001

**Modules not found?**
```bash
npm run install-all
```

## What You Get

### Backend (Node.js/Express)
- RESTful API with JWT authentication
- MongoDB database with Mongoose ODM
- Snowball & Avalanche calculators
- CSV & Excel export functionality
- Input validation & error handling

### Frontend (React/Vite)
- Modern responsive UI with Tailwind CSS
- Interactive charts with Recharts
- Guest mode with localStorage
- Protected routes & auth context
- Mobile-friendly design

## Project Structure

```
debt-tracker/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── context/     # Auth context
│   │   ├── services/    # API calls
│   │   └── utils/       # Helper functions
│   └── package.json
├── server/              # Express backend
│   ├── src/
│   │   ├── models/      # Mongoose models
│   │   ├── routes/      # API routes
│   │   ├── controllers/ # Business logic
│   │   ├── middleware/  # Auth middleware
│   │   └── utils/       # Calculators
│   └── package.json
└── package.json         # Root scripts
```

## Need More Help?

- See **SETUP.md** for detailed setup instructions
- See **README.md** for full feature documentation
- Check the code for inline comments and examples

## Start Building Your Debt-Free Journey! 🎉
