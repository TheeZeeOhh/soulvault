# Living Justice Tracker 🌍

A powerful platform for documenting and tracking social justice incidents with ritual integration and spiritual activism tools.

## 🌟 Features

- **Incident Documentation**: Secure logging and tracking of justice-related events
- **Ritual Integration**: Tag incidents with spiritual practices and ceremonies
- **Media Upload**: Support for sigils, altar cards, and documentation
- **Admin Dashboard**: Comprehensive management interface
- **Encrypted Storage**: Secure data handling with SoulVault integration
- **Export Tools**: Generate reports and encrypted archives

## 🚀 Live Deployment

**Production**: https://living-justice-tracker.herokuapp.com

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: Heroku Postgres
- **Authentication**: NextAuth.js
- **File Storage**: Vercel Blob
- **Deployment**: Heroku

## 📁 Project Structure

\`\`\`
living-justice-tracker/
├── app/                    # Next.js App Router
├── components/             # Reusable UI components
├── lib/                   # Utilities and configurations
├── public/                # Static assets
├── scripts/               # Database migrations
└── types/                 # TypeScript definitions
\`\`\`

## 🔧 Environment Variables

\`\`\`env
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
BLOB_READ_WRITE_TOKEN=
ADMIN_EMAIL=
\`\`\`

## 🚀 Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables
4. Run database migrations: `npm run db:migrate`
5. Start development server: `npm run dev`

## 📊 Database Schema

- **incidents**: Core incident tracking
- **rituals**: Spiritual practice categorization
- **media_uploads**: File storage references
- **users**: Authentication and admin management

## 🔐 Admin Access

Default admin credentials are set during deployment. Access the dashboard at `/admin` after logging in.

## 📝 License

Private - SoulCraft Collective
"# soulvault" 
"# soulvault" 
