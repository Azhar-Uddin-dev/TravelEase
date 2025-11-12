# TravelEase - Vehicle Booking & Trip Management Platform

A full-stack MERN application for vehicle booking and trip management.

## Live Site URL

[Add your live site URL here after deployment]

## Features

- 🚗 **Browse Vehicles**: Explore a wide range of vehicles available for rent
- 🔐 **User Authentication**: Secure login and registration with Firebase Authentication
- 📝 **Vehicle Management**: Add, update, and delete your own vehicle listings
- 📅 **Booking System**: Book vehicles and manage your bookings
- 🎨 **Modern UI**: Beautiful, responsive design with dark/light theme toggle
- 🔍 **Advanced Filtering**: Filter vehicles by category, location, and sort by various criteria
- ⚡ **Fast Performance**: Built with React and optimized for speed
- 📱 **Responsive Design**: Works seamlessly on mobile, tablet, and desktop

## Technology Stack

- **Frontend**: React, React Router, Tailwind CSS
- **Backend**: Node.js, Express.js, MongoDB
- **Authentication**: Firebase Authentication
- **Animation**: Framer Motion, React Spring
- **Date Handling**: date-fns
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase project setup
- MongoDB connection string

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```
   VITE_API_URL=https://3d-models-hub-server-jet.vercel.app
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_firebase_app_id
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [https://3d-models-hub-server-jet.vercel.app](https://3d-models-hub-server-jet.vercel.app) in your browser

## Project Structure

```
src/
├── components/       # Reusable components
├── context/          # React context providers
├── firebase/         # Firebase configuration
├── layout/           # Layout components
├── pages/            # Page components
├── router/           # Routing configuration
└── config/           # Configuration files
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Deployment

This application can be deployed on:
- **Client**: Netlify, Surge, Firebase Hosting
- **Server**: Vercel, Railway, Render

Make sure to:
- Add your domain to Firebase authorized domains
- Set up environment variables in your hosting platform
- Configure redirects for SPA routing

## License

ISC



