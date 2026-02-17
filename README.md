# Debt Tracker Dashboard

A comprehensive debt tracking and analysis web application that helps users manage their debts and visualize payoff strategies using the Snowball and Avalanche methods.

## Features

- **Debt Management**: Add, edit, and delete debt accounts with detailed information
- **Payoff Strategies**: Compare Snowball vs Avalanche debt repayment methods
- **Interactive Visualizations**: Charts showing debt over time, interest savings, and payoff timelines
- **Guest Mode**: Use the calculator without creating an account (data stored locally)
- **User Accounts**: Create an account to save data across devices
- **Export Functionality**: Download debt analysis as CSV or Excel files
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Recharts
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Authentication**: JWT with bcrypt password hashing
- **Export**: xlsx for Excel, json2csv for CSV

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd debt-tracker
```

2. Install dependencies for both client and server:
```bash
npm run install-all
```

3. Configure environment variables:

**Server** - Create `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/debt-tracker
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

**Client** - Create `client/.env`:
```
VITE_API_URL=http://localhost:5000
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Run the application:
```bash
npm run dev
```

This will start both the backend server (port 5000) and frontend development server (port 5173).

## Usage

### Guest Mode
- Click "Continue as Guest" on the landing page
- Add your debts and use all calculator features
- Data is stored in your browser's localStorage
- Create an account later to save data across devices

### With Account
- Sign up with email and password
- Login to access your debts from any device
- All data is securely stored in the database

### Debt Payoff Strategies

**Snowball Method**:
- Focuses on paying off smallest debts first
- Provides psychological wins with quick payoffs
- Best for motivation and momentum

**Avalanche Method**:
- Focuses on highest interest rate debts first
- Saves the most money on interest
- Best for mathematical optimization

## Project Structure

```
debt-tracker/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service layer
│   │   ├── utils/         # Helper functions
│   │   ├── context/       # React Context
│   │   └── App.jsx
│   └── package.json
├── server/                # Node.js backend
│   ├── src/
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # Express routes
│   │   ├── controllers/   # Business logic
│   │   ├── middleware/    # Auth middleware
│   │   └── server.js
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Debts
- `GET /api/debts` - Get all debts
- `POST /api/debts` - Create new debt
- `PUT /api/debts/:id` - Update debt
- `DELETE /api/debts/:id` - Delete debt
- `POST /api/debts/calculate` - Calculate payoff strategies

### Export
- `GET /api/export/debts/csv` - Export debts as CSV
- `POST /api/export/strategy/excel` - Export full analysis as Excel

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
