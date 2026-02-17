# Debt Tracker - Setup Instructions

This guide will help you set up and run the Debt Tracker application on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (cloud)
- **npm** or **yarn** - Comes with Node.js

## Step 1: Install Dependencies

Open your terminal in the project root directory and run:

```bash
# Install root dependencies (concurrently)
npm install

# Install client dependencies
npm run install-client

# Install server dependencies
npm run install-server
```

Or install all at once:

```bash
npm run install-all
```

## Step 2: Set Up MongoDB

### Option A: Local MongoDB

1. Install MongoDB Community Edition from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB:
   ```bash
   # Windows (in Command Prompt as Administrator)
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   # or
   mongod --dbpath /path/to/data/directory
   ```

### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/debt-tracker`)

## Step 3: Configure Environment Variables

### Server Configuration

Create a `.env` file in the `server/` directory:

```bash
cd server
cp .env.example .env
```

Edit `server/.env` with your values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/debt-tracker
# Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/debt-tracker
JWT_SECRET=your-super-secret-jwt-key-change-this
NODE_ENV=development
```

**Important**: Generate a strong JWT secret for production. You can use:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Client Configuration

Create a `.env` file in the `client/` directory:

```bash
cd client
cp .env.example .env
```

Edit `client/.env`:

```env
VITE_API_URL=http://localhost:5000
```

## Step 4: Run the Application

### Development Mode (Recommended)

Run both client and server concurrently from the root directory:

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:5173`

### Run Separately

If you prefer to run them separately:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

## Step 5: Access the Application

Open your browser and navigate to:

```
http://localhost:5173
```

You should see the Debt Tracker landing page!

## Quick Start Guide

1. **Try as Guest**: Click "Continue as Guest" on the login page to test the app without creating an account. Your data will be stored in browser localStorage.

2. **Create Account**: Sign up with an email and password to sync your data across devices.

3. **Add Debts**: Navigate to the "Debts" page and add your debt accounts with details like balance, interest rate, and minimum payment.

4. **Analyze Strategies**: Go to the "Strategy Analyzer" to compare Snowball and Avalanche payoff methods.

5. **Export Data**: Download your debt analysis as CSV or Excel files (requires account).

## Troubleshooting

### MongoDB Connection Issues

**Error**: `MongooseServerSelectionError: connect ECONNREFUSED`

**Solutions**:
- Ensure MongoDB is running: `mongod --version`
- Check your connection string in `server/.env`
- For MongoDB Atlas, verify your IP is whitelisted and credentials are correct

### Port Already in Use

**Error**: `EADDRINUSE: address already in use :::5000`

**Solutions**:
- Change the PORT in `server/.env` to a different number (e.g., 5001)
- Or kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # macOS/Linux
  lsof -ti:5000 | xargs kill -9
  ```

### Module Not Found Errors

**Error**: `Cannot find module 'xyz'`

**Solution**: Reinstall dependencies:
```bash
npm run install-all
```

### CORS Errors

**Error**: `Access to XMLHttpRequest at 'http://localhost:5000/api/...' from origin 'http://localhost:5173' has been blocked by CORS`

**Solution**: 
- Ensure the server is running
- Check that CORS is properly configured in `server/src/server.js`
- Verify `VITE_API_URL` in `client/.env` matches your server URL

## Building for Production

### Build Frontend

```bash
cd client
npm run build
```

This creates optimized production files in `client/dist/`

### Run Production Server

```bash
cd server
NODE_ENV=production npm start
```

### Deploy

For production deployment:
1. Set `NODE_ENV=production` in your environment
2. Use a strong `JWT_SECRET`
3. Use MongoDB Atlas or a managed MongoDB service
4. Consider using PM2 to manage the Node.js process
5. Set up a reverse proxy (nginx) to serve the React build and proxy API requests
6. Use HTTPS in production

## Additional Commands

```bash
# Root directory
npm run client          # Run only frontend
npm run server          # Run only backend
npm run install-client  # Install client dependencies
npm run install-server  # Install server dependencies

# Client directory
npm run dev            # Development server
npm run build          # Production build
npm run preview        # Preview production build
npm run lint           # Run ESLint

# Server directory
npm run dev            # Development with nodemon
npm start              # Production server
```

## Need Help?

- Check the main README.md for feature documentation
- Review the code comments for implementation details
- Open an issue on GitHub (if applicable)

## Next Steps

- Add more debts and experiment with different extra payment amounts
- Compare Snowball vs Avalanche strategies
- Export your debt payoff plan
- Track your progress as you pay down debts

Happy debt-free journey! 🎉
