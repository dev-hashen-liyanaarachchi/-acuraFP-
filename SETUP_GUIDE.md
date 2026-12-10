# acuraFP — Setup & Deployment Guide

Welcome to the **acuraFP** Next.js + Supabase + EmailJS website project located at `D:\acuraFP`.

## 1. Open in IntelliJ IDEA & Run Locally

1. Open **IntelliJ IDEA** → **File → Open** → select `D:\acuraFP`.
2. Open the IntelliJ Terminal and run:
   ```bash
   npm install
   npm run dev
   ```
3. Visit:
   - Public Website: `http://localhost:3000`
   - Admin Panel: `http://localhost:3000/admin`

---

## 2. Supabase Setup (Database, Image Uploads & Admin Auth)

1. Go to [https://supabase.com](https://supabase.com) and create a new project.
2. Open **SQL Editor → New Query**, paste the full contents of `supabase/schema.sql`, and click **Run**.
   - This creates:
     - `floor_plans` table (Portfolio floor plans)
     - `site_media` table (Editable Hero / About / Services showcase images)
     - `contact_inquiries` table (Saved Contact Us submissions)
     - `acurafp-media` public Storage bucket + Row-Level Security policies
3. Create your Admin login account:
   - Go to **Authentication → Users → Add User → Create new user**
   - Enter your admin email & password (check **Auto Confirm User**).
4. Copy your project credentials from **Project Settings → API** and paste them into `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```

---

## 3. EmailJS Setup (Company Inbox + Client Thank-You Auto-Reply)

1. Create a free account at [https://www.emailjs.com](https://www.emailjs.com).
2. Go to **Email Services → Add New Service** (connect your Gmail / Zoho / Outlook company email) and copy the **Service ID**.
3. Copy your **Public Key** from **Account → General**.
4. Create **TWO Email Templates**:

### Template 1: Company Notification (`NEXT_PUBLIC_EMAILJS_ADMIN_TEMPLATE_ID`)
- **To Email**: Your company email (e.g., `hello@acurafp.com`) or `{{to_email}}`
- **Reply-To**: `{{reply_to}}`
- **Subject**: `New Floor Plan Inquiry from {{from_name}} ({{country}})`
- **Content**:
  ```text
  New inquiry received via acuraFP Website:

  Name: {{from_name}}
  Email: {{from_email}}
  Market / Country: {{country}}
  Service Requested: {{service_type}}
  Submitted At: {{submitted_at}}

  Message:
  {{message}}
  ```

### Template 2: Client Thank-You Auto-Reply (`NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID`)
- **To Email**: `{{to_email}}`  *(Important: this sends the thank-you email directly to the client!)*
- **Reply-To**: `{{company_email}}`
- **Subject**: `Thank you for contacting acuraFP Floor Plans!`
- **Content**:
  ```text
  Dear {{to_name}},

  Thank you for reaching out to acuraFP Floor Plans!

  We have received your inquiry regarding {{service_type}} and a member of our Colombo drafting studio will review your brief and get back to you promptly.

  Your message:
  "{{client_message}}"

  Every Space Tells a Story. We Draw It.

  Warm regards,
  acuraFP Floor Plans Team
  Colombo, Sri Lanka
  {{company_email}}
  ```

5. Paste all IDs into `.env.local` and restart `npm run dev`:
   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxx
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxx
   NEXT_PUBLIC_EMAILJS_ADMIN_TEMPLATE_ID=template_xxxxxx
   NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID=template_yyyyyy
   NEXT_PUBLIC_COMPANY_EMAIL=your-company-email@domain.com
   ```
