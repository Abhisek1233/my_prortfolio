# Abhisek Behera — Full Stack Developer Portfolio

A modern, responsive portfolio built with React.js, Tailwind CSS, and Framer Motion featuring a **Liquid Glass UI** in a **Light Blue, Emerald Green, and White** palette across Light and Dark modes.

## Features

- **Liquid Glass UI**: Translucent layered frosted surfaces with subtle sky-blue and emerald caustic refractions and specular highlights in both Light and Dark modes.
- **Restrained Compositor Animations**: Smooth scroll progress indicator, GPU-composited reveals (`transform` and `opacity`), and full `prefers-reduced-motion` compliance.
- **Up-to-Date Career & Academic Profile**: Reflects current MERN Stack Developer role at Naval Solutions Pvt. Ltd., MCA at College of Engineering Bhubaneswar, B.Sc. ITM at Lakshya Institute of Technology, certifications, and flagship projects (MediEz, NEET CBT Platform, Military Asset Management Command System).
- **Accessible Native `<dialog>` Modal & Validated Contact Form**: Native top-layer `ScheduleModal` with scroll containment and post-interaction form validation powered by Web3Forms + `mailto:` fallback.
- **Synchronized Resume PDF**: Downloadable `Abhisek_Behera_Resume.pdf` stored in `src/resume.pdf` and `public/resume.pdf`.

## Tech Stack

- **Frontend**: React.js, Tailwind CSS, Framer Motion, Lucide React
- **Build Tool**: Create React App (`react-scripts`)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure Web3Forms email delivery:
   - Go to [web3forms.com](https://web3forms.com) and generate a free Access Key for your email.
   - Copy `.env.example` to `.env` and set `REACT_APP_WEB3FORMS_ACCESS_KEY`.
   - For Vercel deployments, add `REACT_APP_WEB3FORMS_ACCESS_KEY` in **Project Settings → Environment Variables**.
3. Run locally:
   ```bash
   npm start
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Author

**Abhisek Behera**
- Email: abhisekbehera506@gmail.com
- LinkedIn: https://www.linkedin.com/in/abhisek-behera-a797b3273/
- GitHub: https://github.com/Abhisek1233
