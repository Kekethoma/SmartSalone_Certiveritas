# SmartSalone Certiveritas - Certificate Verification Platform

**SmartSalone Certiveritas** is a blockchain-verified certificate management and job-matching platform built with Next.js, Supabase, and AI-powered matching, designed for Sierra Leone's education and employment ecosystem.

## Features

### For Universities
- Issue blockchain-verified certificates
- Manage student records
- Track certificate verification status
- Secure credential storage

### For Graduates
- View verified certificates
- Share blockchain-verified credentials
- Discover AI-matched job opportunities
- Apply to jobs with verified credentials

### For Employers
- Post job opportunities
- View AI-matched candidates
- Verify candidate credentials instantly
- Review blockchain-verified certificates

### For Admins
- Approve university registrations
- Verify certificates
- Manage users
- View comprehensive audit logs
- Platform analytics

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **AI Matching**: Custom algorithm based on degree, GPA, and field alignment

## Database Schema

### Tables
- `users` - User profiles with roles (admin, graduate, employer)
- `universities` - University records with approval status
- `certificates` - Blockchain-verified certificates
- `jobs` - Job postings from employers
- `applications` - Job applications from graduates
- `job_matches` - AI-generated job matches
- `audit_logs` - System action tracking

### Security
- Row Level Security (RLS) enabled on all tables
- Role-based access control
- Blockchain hash verification

## Environment Variables

Required environment variables:
\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
\`\`\`

## Getting Started

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

3. Run database migrations:
   - Execute SQL scripts in `scripts/` folder in order
   - Scripts create tables, RLS policies, and triggers

## AI Matching Algorithm

The job matching system uses a scoring algorithm based on:
- **Degree Level Match** (30%): Compares candidate degree with job requirements
- **Field of Study Match** (30%): Matches academic field with job domain
- **GPA Match** (20%): Evaluates GPA against requirements
- **Verification Status** (20%): Prioritizes blockchain-verified credentials

Matches above 50% threshold are displayed to both graduates and employers.

## Email Notifications

The platform sends automated emails for:
- User signup (welcome email)
- University registration (pending approval)
- University approval/rejection
- Certificate upload confirmation
- Certificate verification
- Job matches found
- Application received

Currently logs to console. For production, integrate with:
- Resend
- SendGrid
- Postmark
- AWS SES

## Audit Logging

All critical actions are logged to the `audit_logs` table:
- User signups and logins
- University registrations and approvals
- Certificate uploads and verifications
- Job postings
- Job match generation
- Email notifications sent

Admins can view complete audit trail in the dashboard.

## API Routes

- `/api/users` - User management (admin only)
- `/api/universities` - University CRUD operations
- `/api/universities/[id]/approve` - Approve/reject universities
- `/api/certificates` - Certificate management
- `/api/certificates/[id]/verify` - Verify/reject certificates
- `/api/jobs` - Job posting management
- `/api/job-matches` - Job matching operations
- `/api/match-jobs` - Generate AI matches for a job

## Deployment

Ready for deployment on Vercel:
1. Connect your GitHub repository
2. Add environment variables
3. Deploy

The platform uses Supabase for production database and authentication.

## License

MIT
