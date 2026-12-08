# Abhitha Polupe — Personal Portfolio

A modern, responsive developer & data analyst portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, designed for **Abhitha Polupe**.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS (dark-first theme with light mode toggle)
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Deployment:** Vercel

## Features

- Responsive sticky glassmorphism navigation bar with dark/light mode toggle
- Hero section with resume download (`/Abhitha_Polupe_Resume.pdf`), project anchor, and social links
- About & Education timeline (`Swarnandhra College of Engineering and Technology`, B.Tech CSE, CGPA `8.67` / `82%`)
- Categorized Technical Skills (without arbitrary proficiency percentages)
- Filterable Featured Projects with interactive Case Study modals (overview, problem statement, solution, key features, stack, and verified GitHub link)
- Experience, Internships & Hackathon Achievements timeline
- Verified Certifications grid
- Functional Contact Form backed by `/api/contact` and Formspree integration
- Custom `404` page, loading UI, custom SVG favicon, and SEO metadata

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your environment file from `.env.example`:

   ```bash
   cp .env.example .env.local
   ```

3. Configure Formspree in `.env.local` for the contact form:

   ```env
   FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Build and verify production output:

   ```bash
   npm run build
   npm run start
   ```

## GitHub Repository Setup

```bash
git init
git add .
git commit -m "Initial portfolio website for Abhitha Polupe"
git branch -M main
git remote add origin https://github.com/Abhitha611/Portifolio.git
git push -u origin main
```

## Vercel Deployment Instructions

1. Push the repository to GitHub.
2. Log in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Add environment variables under **Project Settings → Environment Variables**:
   - `FORMSPREE_ENDPOINT`: Your Formspree endpoint URL (e.g., `https://formspree.io/f/xxxxxxx`)
   - `NEXT_PUBLIC_SITE_URL`: Your production Vercel domain (e.g., `https://abhitha-polupe.vercel.app`)
5. Click **Deploy**. Vercel automatically detects Next.js and runs `npm run build`.
