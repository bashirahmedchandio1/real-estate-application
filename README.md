# Wonre - Modern Real Estate Application

Wonre is a premium, full-stack real estate application built with Next.js 16, designed to provide a seamless experience for buying, selling, and renting properties. It features a modern, responsive UI, robust authentication, and comprehensive property management capabilities.

![Wonre Hero](https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=600&fit=crop)

## 🚀 Tech Stack

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Database:** [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Authentication:** Custom JWT (JSON Web Tokens) with HTTP-only cookies
- **Security:** bcryptjs for password hashing

## ✨ Features

### 🔐 Authentication & Security

- **Secure Sign Up & Login:** User registration and login with input validation.
- **JWT Authentication:** Stateless authentication using HTTP-only cookies for enhanced security.
- **Protected Routes:** Middleware to protect admin and user-specific routes.
- **Role-Based Access Control:** Admin and User roles with specific permissions.

### 🏠 Property Management

- **Advanced Search:** Filter properties by location, type, price range, bedrooms, and bathrooms.
- **Property Listings:** Browse a grid of available properties with key details.
- **Property Details:** Comprehensive view of property features, amenities, location, and agent contact info.
- **Featured Properties:** Highlighted properties on the homepage.

### 🎨 User Interface

- **Modern Design:** Clean, glassmorphism-inspired UI with smooth transitions and animations.
- **Responsive Layout:** Fully optimized for mobile, tablet, and desktop devices.
- **Interactive Components:**
  - Auto-playing Hero Carousel
  - Service cards with hover effects
  - Image galleries for properties
  - Loading skeletons and animations

### 👤 User Dashboard

- **Profile Management:** View and manage user profile details.
- **Wishlist:** (Coming Soon) Save favorite properties.
- **Dashboard:** Personalized area for authenticated users.

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB instance (local or Atlas)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/yourusername/wonre.git
   cd wonre
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory and add the following:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_strong_jwt_secret_key
   NODE_ENV=development
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   ```

5. **Open the application:**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                  # Next.js App Router pages and API routes
│   ├── api/              # Backend API endpoints (auth, properties)
│   ├── auth/             # Authentication pages (login, register)
│   ├── dashboard/        # User dashboard pages
│   ├── properties/       # Property listing and detail pages
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Homepage
├── components/           # Reusable UI components
│   ├── ui/               # shadcn/ui primitives
│   ├── Hero.tsx          # Homepage hero section
│   ├── Navbar.tsx        # Responsive navigation bar
│   └── ...
├── constants/            # Static data and constants
├── hooks/                # Custom React hooks (useAuth)
├── lib/                  # Utility functions (db, jwt, auth)
├── models/               # Mongoose database models
└── types/                # TypeScript type definitions
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
