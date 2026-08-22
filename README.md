# Grand Horizon Hotel Management System

A full-stack hotel management website with public booking and admin dashboard.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + React + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Auth**: NextAuth.js (credentials provider for admin)
- **Payments**: Stripe Checkout
- **Email**: Resend
- **Media**: Cloudinary
- **Hosting**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database
- Stripe account
- Resend account
- Cloudinary account (optional)

### Installation

1. Clone the repository:
   ```bash
   cd hotel.2.0
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```

4. Set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Admin Credentials

- **Email**: hnradepoju@gmail.com
- **Password**: admin123

## Features

### Public Site
- Browse rooms with filtering
- View room details and gallery
- Online booking with Stripe payment
- Booking confirmation and email notifications
- Contact form

### Admin Dashboard
- Dashboard overview with stats
- Booking management
- Transaction history with CSV export
- Room CRUD operations
- Content management
- Reports and analytics

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Database

Recommended database providers:
- Supabase (PostgreSQL)
- Railway (PostgreSQL)
- Neon (PostgreSQL)

Update the `DATABASE_URL` in your environment variables with your database connection string.

## Stripe Setup

1. Create a Stripe account
2. Get your API keys from the Stripe dashboard
3. Set up a webhook endpoint for `checkout.session.completed` events
4. Add the webhook secret to your environment variables

## Email Setup

1. Create a Resend account
2. Get your API key
3. Verify your sending domain
4. Add the API key to your environment variables

## License

This project is private and proprietary.
