# Nestora -- Real Estate Platform

Nestora is a full-stack real estate platform where users can explore
properties, create and manage listings, contact property owners, and
book property-viewing appointments.

## Features

-   **Authentication:** User sign-up and sign-in with JWT-based
    authentication and protected routes.
-   **Property listings:** Create, view, edit, and delete property
    listings.
-   **Image uploads:** Upload property and profile images using
    Cloudinary.
-   **Property discovery:** Browse listings and search/filter
    properties.
-   **Contact landlord:** Contact a property owner through an email
    link.
-   **Viewing appointments:** Book property-viewing appointments.
-   **Customer dashboard:** View and cancel your booked appointments.
-   **Landlord dashboard:** View received appointments and confirm or
    cancel bookings.
-   **Responsive UI:** Interface built with React and Tailwind CSS.

## Tech Stack

**Frontend** - React - React Router - Redux Toolkit - Tailwind CSS

**Backend** - Node.js - Express.js - MongoDB and Mongoose - JWT and
bcrypt - Multer - Cloudinary

## Project Structure

``` text
Nestora/
├── api/       # Express backend
└── client/    # React frontend
```

## Getting Started

### 1. Clone the repository

``` bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Nestora
```

### 2. Install backend dependencies

``` bash
cd api
npm install
```

Create an `.env` file inside the `api` folder:

``` env
MONGO=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Add any other environment variables required by your local
configuration. Never commit your `.env` file.

### 3. Start the backend

Run the development script configured in `api/package.json` (commonly):

``` bash
npm run dev
```

### 4. Install frontend dependencies

Open a second terminal:

``` bash
cd client
npm install
```

### 5. Start the frontend

Run the development script configured in `client/package.json`
(commonly):

``` bash
npm run dev
```

Open the local URL shown in your terminal.

## Appointment Workflow

1.  A signed-in user opens a property listing and requests a viewing by
    selecting a date and time.
2.  The user can view their bookings under **My Appointments** and
    cancel a booking.
3.  The property owner can open **Profile → Manage Appointments** to
    view requests.
4.  The property owner can confirm or cancel pending appointments.
5.  The updated status is reflected in the customer's appointment list.

## Security Notes

-   Keep database credentials, JWT secrets, and Cloudinary credentials
    in environment variables.
-   Do not commit `.env` files or expose secret keys in frontend code.
-   Use a strong, unique `JWT_SECRET` in production.

## Future Improvements

-   Email notifications for appointment updates.
-   Password reset by email.
-   Guest appointment booking.
-   Additional validation, testing, and production security hardening.

## Author

**Aryan Bhatare**

------------------------------------------------------------------------

This project was developed as a real-estate platform project for
learning and internship work.
