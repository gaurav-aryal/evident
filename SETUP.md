# EVIDENT Setup Guide

This guide will walk you through setting up EVIDENT locally and deploying it to production.

## Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier is fine)
- A Stripe account (optional for v1, required for billing)
- Git installed

## Step 1: Clone and Install

```bash
git clone <your-repo-url>
cd evident-app
npm install
```

## Step 2: Set Up Supabase

### 2.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in:
   - Name: `evident` (or your preferred name)
   - Database Password: (save this securely)
   - Region: Choose closest to your users
   - Pricing Plan: Free tier is fine for MVP

### 2.2 Run Database Migrations

1. In your Supabase dashboard, go to the SQL Editor
2. Copy the contents of `supabase/migrations/20250101000000_initial_schema.sql`
3. Paste it into the SQL Editor and click "Run"
4. Verify all tables were created by going to Table Editor

### 2.3 Create Storage Bucket

1. In Supabase dashboard, go to Storage
2. Click "New Bucket"
3. Name it `evidence`
4. Make it **public** (for easier file access in v1)
5. Click "Create bucket"

### 2.4 Set Up RLS Policies for Storage

In the SQL Editor, run:

```sql
-- Storage policies for evidence bucket
CREATE POLICY "Users can upload evidence"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'evidence');

CREATE POLICY "Users can view their org evidence"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'evidence');

CREATE POLICY "Users can delete their org evidence"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'evidence');
```

### 2.5 Get Your Supabase Credentials

1. Go to Project Settings → API
2. Copy these values:
   - **Project URL** (starts with https://)
   - **anon public** key
   - **service_role** key (keep this secret!)

## Step 3: Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env.local
```

2. Edit `.env.local` with your values:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Stripe Configuration (optional for v1)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Step 4: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 5: Test the Application

### 5.1 Sign Up

1. Go to http://localhost:3000
2. Click "Get Started" or "Sign up"
3. Fill in:
   - Full Name
   - Work Email
   - Company Name
   - Password
4. Click "Create account"

You should be redirected to the dashboard!

### 5.2 Verify Controls Were Created

1. Click "Controls" in the sidebar
2. You should see 14 SOC 2 controls organized by category
3. Click on any control to view details

### 5.3 Test Evidence Upload

1. Click on a control (e.g., CC1.1)
2. Upload a test file (PDF, image, or document)
3. Add optional notes
4. Click "Upload Evidence"
5. Verify the file appears in the evidence list

### 5.4 Update Control Status

1. On a control detail page, use the status dropdown
2. Change status to "In Progress" or "Pass"
3. Return to Dashboard
4. Verify the compliance percentage updated

## Step 6: Stripe Setup (Optional)

For billing functionality:

1. Go to [stripe.com/dashboard](https://dashboard.stripe.com)
2. Create a Product:
   - Name: "SOC 2 Compliance Platform"
   - Recurring: Monthly
   - Price: $149
3. Create a Payment Link (optional for v1)
4. Add Stripe keys to `.env.local`

For v1, you can manually manage subscriptions. Just update the `subscription_status` in the database.

## Step 7: Deploy to Production

### Option A: Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Add environment variables:
   - All variables from `.env.local`
   - Change `NEXT_PUBLIC_APP_URL` to your production URL
6. Click "Deploy"

### Option B: Other Platforms

EVIDENT works on any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

Just make sure to:
- Set all environment variables
- Use Node.js 18+
- Configure build command: `npm run build`
- Configure start command: `npm start`

## Troubleshooting

### "Error establishing database connection"
- Verify your Supabase URL and keys in `.env.local`
- Check that RLS policies are enabled
- Ensure you ran the migration script

### "Evidence upload failed"
- Verify the `evidence` storage bucket exists
- Check storage bucket is public
- Verify RLS policies for storage are set

### "User not found after signup"
- Check that the trigger function `update_updated_at_column` was created
- Verify RLS policies allow user creation
- Check Supabase logs for errors

### Controls not showing up
- Verify the `controls` table has data
- Check that `org_id` matches your user's organization
- Try running the seed script manually in SQL Editor

## Next Steps

Once your MVP is working:

1. **Get Your First Customer**
   - Share on Twitter/X with #SOC2 hashtag
   - Post in Indie Hackers
   - Reach out to YC companies
   - Use the outreach script in the business plan

2. **Gather Feedback**
   - Ask customers what's confusing
   - Watch them use the product
   - Fix UX issues immediately

3. **Plan v2 Features**
   - Google Workspace integration
   - GitHub integration
   - Scheduled reminders
   - Based on customer feedback!

## Support

For issues or questions:
- Check the README.md for general info
- Review this SETUP.md for configuration help
- Check Supabase logs for backend errors
- Check browser console for frontend errors

Good luck with EVIDENT! 🚀
