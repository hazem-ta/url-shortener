# URL Shortener

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-22.x-green)]()
[![React](https://img.shields.io/badge/React-18.x-blue)]()
[![MongoDB](https://img.shields.io/badge/MongoDB-8.x-green)]()

> A modern URL shortener built with React, Node.js, and MongoDB

A full-stack URL shortening application with user authentication, click tracking, and a responsive dashboard. Users can create short URLs, track clicks, and manage their links through an intuitive interface.

## Features

- ✅ **User Authentication** - Secure register/login with JWT tokens
- ✅ **URL Shortening** - Create short, memorable links instantly
- ✅ **Click Tracking** - Monitor how many times each link is clicked
- ✅ **Copy to Clipboard** - One-click copy for easy sharing
- ✅ **Dashboard** - Manage all your shortened URLs in one place
- ✅ **Delete URLs** - Remove links you no longer need
- ✅ **Responsive Design** - Works on desktop and mobile devices

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, Vite, React Router |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose |
| **Authentication** | JWT (JSON Web Tokens) |
| **Password Hashing** | bcryptjs |
| **Short Code Generation** | nanoid |

## Prerequisites

- Node.js 18 or higher
- MongoDB (local installation or MongoDB Atlas cloud)
- npm or yarn package manager

## Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd url-shortener

# Install root dependencies
npm install

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

## Environment Variables

### Server (.env)

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/url-shortener
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

### Client (.env)

Create a `.env` file in the `client/` directory:

```env
VITE_API_URL=http://localhost:5000
```

## Running Locally

### Step 1: Start MongoDB

```bash
# If using local MongoDB
mongod
```

Or use MongoDB Atlas connection string for cloud database.

### Step 2: Start the Backend

```bash
cd server
npm start
```

The API server will run on http://localhost:5000

### Step 3: Start the Frontend

```bash
cd client
npm run dev
```

The frontend will run on http://localhost:3000

Open your browser and navigate to http://localhost:3000 to start using the app.

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| POST | `/api/auth/register` | Register a new user | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/me` | Get current user | ✅ |

### URL Management

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| POST | `/api/urls` | Create a new short URL | ✅ |
| GET | `/api/urls` | Get all user's URLs | ✅ |
| DELETE | `/api/urls/:id` | Delete a URL | ✅ |

### Redirect

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/:shortCode` | Redirect to original URL |

## Project Structure

```
url-shortener/
├── server/
│   ├── index.js              # Express server entry point
│   ├── package.json          # Server dependencies
│   ├── .env                  # Server environment variables
│   ├── models/
│   │   ├── User.js           # User schema (username, email, password)
│   │   └── Url.js            # URL schema (originalUrl, shortCode, clicks)
│   ├── routes/
│   │   ├── auth.js           # Authentication routes
│   │   └── urls.js           # URL CRUD routes
│   └── middleware/
│       └── auth.js           # JWT authentication middleware
├── client/
│   ├── index.html            # HTML entry point
│   ├── package.json          # Client dependencies
│   ├── vite.config.js        # Vite configuration
│   ├── .env                  # Client environment variables
│   └── src/
│       ├── main.jsx          # React app entry point
│       ├── App.jsx           # Main app component with routing
│       ├── index.css         # Global styles
│       ├── pages/
│       │   ├── Login.jsx     # Login page
│       │   ├── Register.jsx  # Registration page
│       │   └── Dashboard.jsx # Main dashboard
│       └── context/
│           └── AuthContext.jsx  # Authentication context provider
├── package.json              # Root package.json with scripts
└── README.md                 # This file
```

## Deployment

### Backend Deployment (Render/Railway)

1. Push your code to a GitHub repository
2. Create a new web service on Render or Railway
3. Connect your GitHub repository
4. Set the following environment variables:
   - `PORT`: 5000
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: A secure random string (use a password generator)

### Frontend Deployment (Vercel)

1. Connect your GitHub repository to Vercel
2. Set the following environment variable:
   - `VITE_API_URL`: Your backend URL (e.g., https://your-api.onrender.com)
3. Deploy

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md).

## Usage

1. **Register** - Create an account with username, email, and password
2. **Login** - Sign in with your credentials
3. **Create URL** - Paste any URL and click "Shorten"
4. **Share** - Copy the shortened URL and share it
5. **Track** - View click counts in your dashboard
6. **Manage** - Delete URLs you no longer need

## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

## Future Improvements

- [ ] Custom short codes (choose your own alias)
- [ ] QR code generation for shortened URLs
- [ ] URL expiration dates
- [ ] Click analytics with charts and graphs
- [ ] User profile management
- [ ] Bulk URL shortening
- [ ] Password reset functionality

## License

MIT License - see the [LICENSE](LICENSE) file for details.

## Author

Created by [Your Name](https://github.com/yourusername)

---

<div align="center">

⭐ Star this repository if you found it helpful!

</div>
