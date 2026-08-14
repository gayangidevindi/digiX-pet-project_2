# DigiX - E-Commerce Platform

A full-stack e-commerce application built with React and Node.js, featuring product browsing, shopping cart management, secure authentication, and integrated payment processing via PayHere.

## 🚀 Features

- **User Authentication**: Google OAuth and Facebook login integration
- **Product Catalog**: Browse and view detailed product information
- **Shopping Cart**: Add/remove items and manage quantities
- **Payment Integration**: PayHere payment gateway integration
- **Responsive Design**: Mobile-friendly user interface
- **Secure Backend**: JWT-based authentication and authorization
- **Database**: MongoDB for persistent data storage
- **User Profiles**: Account management and order history

## 📋 Table of Contents

- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Available Scripts](#available-scripts)
- [API Endpoints](#api-endpoints)
- [Project Architecture](#project-architecture)
- [Technologies Used](#technologies-used)
- [Contributing](#contributing)
- [License](#license)

## 📁 Project Structure

```
digiX-pet-project/
├── backend/                    # Node.js/Express server
│   ├── config/
│   │   └── passport.js        # Passport.js authentication configuration
│   ├── controllers/
│   │   └── cartController.js  # Cart business logic
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT authentication middleware
│   ├── models/
│   │   ├── Cart.js            # Cart data model
│   │   ├── Product.js         # Product data model
│   │   └── User.js            # User data model
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   ├── product.js         # Product routes
│   │   └── cart.js            # Cart routes
│   ├── seeder.js              # Database seeder
│   ├── server.js              # Express server entry point
│   └── package.json
│
├── frontend/                   # React application
│   ├── public/
│   │   ├── index.html
│   │   ├── images/            # Static images
│   │   └── ...
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js      # Navigation header
│   │   │   └── Footer.js      # Footer component
│   │   ├── pages/
│   │   │   ├── Landing.js     # Landing page
│   │   │   ├── Home.js        # Home page
│   │   │   ├── SignIn.js      # Login page
│   │   │   ├── SignUp.js      # Registration page
│   │   │   ├── Products.js    # Products listing
│   │   │   ├── Details.js     # Product details
│   │   │   ├── Cart.js        # Shopping cart
│   │   │   ├── About.js       # About page
│   │   │   ├── Services.js    # Services page
│   │   │   ├── Contact.js     # Contact page
│   │   │   ├── PaymentSuccess.js
│   │   │   └── PaymentCancel.js
│   │   ├── utils/
│   │   │   └── auth.js        # Authentication utilities
│   │   ├── api.js             # API client configuration
│   │   ├── App.js             # Main App component
│   │   ├── index.js           # React entry point
│   │   └── ...
│   └── package.json
│
└── package.json               # Root package.json
```

## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn** (package manager)
- **MongoDB** (local or cloud instance - MongoDB Atlas)
- **Git**

### Required Accounts

- **Google OAuth**: Developer credentials from [Google Cloud Console](https://console.cloud.google.com/)
- **Facebook App**: Developer credentials from [Facebook Developers](https://developers.facebook.com/)
- **PayHere Account**: For payment processing integration

## 📦 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/gayangidevindi/pet-Project-digix.git
cd digiX-pet-project
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## ⚙️ Configuration

### Backend Configuration

Create a `.env` file in the `backend/` directory with the following variables:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# Facebook OAuth
FACEBOOK_APP_ID=your_facebook_app_id
FACEBOOK_APP_SECRET=your_facebook_app_secret
FACEBOOK_CALLBACK_URL=http://localhost:5000/api/auth/facebook/callback

# PayHere Configuration
PAYHERE_MERCHANT_ID=your_merchant_id
PAYHERE_MERCHANT_SECRET=your_merchant_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### Frontend Configuration

Update the API endpoint in `frontend/src/api.js` (if needed):

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## 🚀 Running the Application

### Option 1: Run Frontend and Backend Separately

**Terminal 1 - Start Backend Server:**

```bash
cd backend
npm run dev
```

The backend server will run on `http://localhost:5000`

**Terminal 2 - Start Frontend Development Server:**

```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000`

### Option 2: Production Build

**Build Frontend:**

```bash
cd frontend
npm run build
```

**Start Production Server:**

```bash
cd backend
npm start
```

The application will be served on `http://localhost:5000`

## 📜 Available Scripts

### Backend Scripts

```bash
npm start          # Start production server
npm run dev        # Start development server with hot reload (nodemon)
```

### Frontend Scripts

```bash
npm start          # Start development server
npm run build      # Create production build
npm test           # Run tests
npm run deploy     # Deploy to GitHub Pages
```

### Database Seeding

To populate the database with sample data:

```bash
cd backend
node seeder.js
```

## 🔌 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register new user |
| POST | `/login` | Login with email/password |
| GET | `/google` | Google OAuth login |
| GET | `/google/callback` | Google OAuth callback |
| GET | `/facebook` | Facebook OAuth login |
| GET | `/facebook/callback` | Facebook OAuth callback |
| POST | `/logout` | Logout user |

### Product Routes (`/api/products`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all products |
| GET | `/:id` | Get product by ID |
| POST | `/` | Create product (admin) |
| PUT | `/:id` | Update product (admin) |
| DELETE | `/:id` | Delete product (admin) |

### Cart Routes (`/api/cart`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get user's cart |
| POST | `/add` | Add item to cart |
| PUT | `/:id` | Update cart item |
| DELETE | `/:id` | Remove item from cart |
| DELETE | `/` | Clear cart |

## 🏗️ Project Architecture

### Technology Stack

#### Frontend
- **React 19.1**: UI framework
- **React Router 7.9**: Client-side routing
- **Axios 1.12**: HTTP client
- **Lucide React**: Icon library
- **React Icons**: Additional icon set

#### Backend
- **Express.js 4.21**: Web framework
- **Node.js**: Runtime environment
- **MongoDB 7.6**: NoSQL database with Mongoose ODM
- **Passport.js 0.7**: Authentication middleware

#### Authentication & Security
- **Passport Google OAuth**: Social login
- **Passport Facebook**: Social login
- **JWT (JSON Web Tokens)**: Token-based authentication
- **Bcryptjs 3.0**: Password hashing

#### Additional Tools
- **CORS**: Cross-origin resource sharing
- **Dotenv**: Environment variable management
- **Nodemon**: Development server auto-reload

### Data Models

#### User Model
```
- email
- password (hashed)
- googleId
- facebookId
- fullName
- profilePicture
- createdAt
- updatedAt
```

#### Product Model
```
- name
- description
- price
- quantity
- category
- image
- createdAt
- updatedAt
```

#### Cart Model
```
- userId
- items []
  - productId
  - quantity
  - price
- totalPrice
- createdAt
- updatedAt
```

## 🔐 Authentication Flow

1. User clicks login/register
2. Frontend redirects to OAuth provider or traditional login
3. Backend validates credentials using Passport.js
4. JWT token generated and sent to frontend
5. Frontend stores token (usually in localStorage or cookies)
6. Subsequent requests include JWT in Authorization header
7. Backend middleware validates token before processing requests

## 🎨 Frontend Pages

- **Landing**: Welcome page with hero section
- **Home**: Main dashboard with featured products
- **Products**: Product catalog with filtering and search
- **Details**: Individual product page with full details
- **Cart**: Shopping cart management
- **SignIn/SignUp**: Authentication pages
- **About**: Company information
- **Services**: Services overview
- **Contact**: Contact form
- **PaymentSuccess/Cancel**: Payment status pages

## 🚀 Deployment

### Frontend Deployment (GitHub Pages)

```bash
cd frontend
npm run deploy
```

### Backend Deployment

The backend can be deployed to:
- Heroku
- Railway
- Render
- AWS (EC2, Elastic Beanstalk)
- DigitalOcean
- Azure App Service

Ensure all environment variables are configured on your hosting platform.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Gayangi Devindi**

- GitHub: [@gayangidevindi](https://github.com/gayangidevindi)
- Repository: [pet-Project-digix](https://github.com/gayangidevindi/pet-Project-digix)

## 📞 Support

For support, open an issue on the GitHub repository or contact the maintainer.

## 📚 Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Passport.js Documentation](https://www.passportjs.org/)
- [PayHere Integration Guide](https://www.payhere.lk/)

---

**Happy Coding! 🎉**
