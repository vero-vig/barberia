# Barber Shop Visagismo - Landing Page

## Project Overview
Professional landing page for "Barber Shop Visagismo," a barber business specializing in visagismo (personalized image consulting for men). The site showcases transformation services with before/after galleries and WhatsApp booking integration.

## Design System
- **Primary Color**: Navy Blue (#1a2f5a / HSL 220 60% 25%)
- **Accent Color**: Lime Green (HSL 84 60% 55%)
- **Typography**: 
  - Headings: Montserrat (700-800 weight)
  - Body: Open Sans (400-500 weight)
- **Aesthetic**: Dark masculine theme with professional, modern styling

## Features
✅ **8 Complete Sections**:
1. Hero - Full-screen introduction with barber shop imagery
2. About - Personal story and visagismo philosophy
3. Services - 4 service offerings (Corte, Barba, Asesoría, Pack completo)
4. Tools Image - Professional barber equipment showcase
5. Testimonials - 3 client success stories
6. Gallery - Before/after transformation images
7. Contact - Complete contact information with functional form
8. Final CTA - Strong conversion section
9. Footer - Branding

✅ **WhatsApp Integration**: All CTAs link to wa.me/5491112345678 with pre-filled Spanish message

✅ **Smooth Scrolling Navigation**: Fixed header with instant smooth-scroll to sections

✅ **Responsive Design**: Mobile-first approach with breakpoints for all devices

✅ **Professional Images**: 9 AI-generated images showcasing barber shop interior, transformations, tools, and client testimonial photos

✅ **SEO Optimized**: Meta tags, Open Graph, descriptive titles

✅ **Contact Form**: Functional contact form with validation (nombre, email, teléfono, comentario) and success notifications

## Technical Stack
- React 18 with Wouter routing
- Vite build tool
- TailwindCSS + shadcn/ui components
- TypeScript
- No backend required (static landing page)

## Content Language
All content is in Spanish (Argentina dialect) as specified for the target audience.

## Recent Changes (November 10, 2025)
- Initial project setup and complete landing page implementation
- Configured custom design system with navy blue/lime color scheme
- Generated 6 professional barber shop images
- Implemented all 8 required sections with exact Spanish copy
- Added WhatsApp booking integration across all CTAs
- Configured smooth scroll navigation
- Implemented responsive mobile design
- Added SEO meta tags and Open Graph data
- **NEW**: Added complete Contact section with:
  - Physical address: Av. Santa Fe 2845, Piso 3, Palermo, CABA
  - WhatsApp and email links
  - Business hours display
  - Functional contact form with validation (nombre, email, teléfono, comentario)
  - Success toast notifications
  - Responsive 2-column layout (stacks on mobile)
- Moved Final CTA section (navy blue background) to appear before Contact section
- Changed primary color from teal to navy blue (#1a2f5a) throughout entire site
- Updated Final CTA button to use lime green accent color for better contrast against navy background
- Removed first gallery image, kept only 2 transformation images in 2-column layout
- Added professional headshot photos for all 3 testimonials (Marcos 35, Luciano 28, Diego 42)
- All testimonial photos are square format (1:1) with object-cover to prevent distortion
- Changed Hero title to "Transformate y sentite auténtico" (simplified and more direct)
- Tested end-to-end functionality successfully including form validation

## Running the Project
The application runs on port 5000 via the "Start application" workflow:
```
npm run dev
```

## File Structure
- `client/src/pages/home.tsx` - Main landing page component
- `client/src/App.tsx` - App router configuration
- `client/src/index.css` - Global styles and design tokens
- `client/index.html` - HTML entry point with fonts and SEO
- `tailwind.config.ts` - Tailwind configuration with custom colors
- `attached_assets/generated_images/` - Professional barber shop images

## User Preferences
- Spanish language for all content
- Dark, masculine aesthetic
- Focus on before/after transformations
- WhatsApp as primary booking method
- Professional, high-quality visual presentation
