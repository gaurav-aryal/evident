# EVIDENT Testing Guide

Once your Supabase is configured, here's what to test:

## ✅ Testing Checklist

### 1. Landing Page (No Auth Required)
- [ ] Open http://localhost:3000
- [ ] See professional landing page
- [ ] Click "Get Started" button
- [ ] Click "View Pricing" scrolls to pricing section
- [ ] All sections load properly
- [ ] Mobile responsive (resize browser)

### 2. Sign Up Flow
- [ ] Click "Get Started" or "Sign up"
- [ ] Fill out the form:
  - Full Name: Your name
  - Work Email: your.email@example.com
  - Company Name: Test Company Inc
  - Password: TestPassword123!
  - Confirm Password: TestPassword123!
- [ ] Click "Create account"
- [ ] Should redirect to /dashboard
- [ ] See your name in the sidebar

### 3. Dashboard
- [ ] See "Compliance Dashboard" heading
- [ ] See 4 stat cards:
  - Compliance Rate (should show 0%)
  - Passed Controls (0)
  - In Progress (0)
  - Needs Attention (14)
- [ ] See "Recent Controls" table with 10 controls
- [ ] Each control shows:
  - Code (e.g., CC1.1)
  - Name
  - Category
  - Status badge
  - Evidence count (0)

### 4. Controls List
- [ ] Click "Controls" in sidebar
- [ ] See controls grouped by category
- [ ] Categories shown:
  - Common Criteria - Control Environment
  - Common Criteria - Logical Access
  - Common Criteria - System Operations
  - Common Criteria - Change Management
  - Common Criteria - Risk Mitigation
  - Availability
- [ ] Each category shows progress (0% complete)
- [ ] Click on any control opens detail page

### 5. Control Detail Page
- [ ] Click on a control (e.g., CC1.1)
- [ ] See control code, name, category
- [ ] See status dropdown (top right)
- [ ] See control description
- [ ] See "Evidence" section with upload form
- [ ] See "No evidence uploaded yet" message

### 6. Evidence Upload
- [ ] On control detail page, click "Choose file"
- [ ] Select a test file (PDF, image, or document)
- [ ] Add optional notes in the text area
- [ ] Click "Upload Evidence"
- [ ] Should see "Evidence uploaded successfully!" message
- [ ] File should appear in the evidence list below
- [ ] Shows:
  - File name
  - Uploaded by your name
  - Upload date
  - File size
  - Download button

### 7. Control Status Update
- [ ] On control detail page, click status dropdown (top right)
- [ ] Change status to "In Progress"
- [ ] Page should update (no error)
- [ ] Go back to Dashboard
- [ ] "In Progress" count should be 1
- [ ] Change another control to "Pass"
- [ ] Dashboard should show 1 passed control
- [ ] Compliance percentage should update

### 8. Navigation
- [ ] Click "Dashboard" - goes to dashboard
- [ ] Click "Controls" - goes to controls list
- [ ] Click "Evidence" - (page not built yet, expected)
- [ ] Click "Policies" - (page not built yet, expected)
- [ ] Click "Settings" - (page not built yet, expected)

### 9. Authentication
- [ ] Click "Sign out" button in sidebar
- [ ] Should redirect to /login
- [ ] Try accessing /dashboard directly
- [ ] Should redirect back to /login
- [ ] Sign in with your credentials
- [ ] Should redirect to /dashboard

### 10. Sign In Flow
- [ ] Go to /login
- [ ] Enter your email and password
- [ ] Click "Sign in"
- [ ] Should redirect to /dashboard
- [ ] Your data should still be there

## 🐛 Common Issues & Solutions

### "Runtime Error: Supabase client error"
- Check .env.local has correct Supabase URL and keys
- Restart dev server after changing .env.local

### "Error uploading evidence"
- Make sure storage bucket "evidence" is created
- Check bucket is set to public
- Verify storage RLS policies are set

### "Controls not showing up"
- Run the database migration in Supabase SQL Editor
- Check that controls were created for your org_id
- Verify you're signed in

### Dashboard shows 0% even after marking controls as Pass
- Check that control status actually updated in database
- Verify RLS policies allow updates
- Check browser console for errors

## 📸 What Success Looks Like

After testing, you should have:
- ✅ Created an account
- ✅ Uploaded at least 1 evidence file
- ✅ Changed at least 2 control statuses
- ✅ Dashboard showing updated metrics
- ✅ No errors in browser console

## Next Steps After Testing

1. Create a GitHub repository
2. Push your code
3. Deploy to Vercel
4. Share with beta testers
5. Get your first paying customer!

---

**Having issues?** Check:
- Browser console (F12) for errors
- Supabase Dashboard > Logs for backend errors
- .env.local file has correct values
- Database migration was run successfully
