# Design Guidelines: Barber Shop Visagismo Landing Page

## Design Approach
**Reference-Based**: Modern masculine barbershop aesthetic with professional transformation focus. Draw inspiration from premium men's grooming services and lifestyle brands that balance elegance with accessibility.

## Core Design Elements

### Typography
**Headlines**: Montserrat or Oswald (Bold, 700-800 weight)
- Hero title: 3xl to 5xl
- Section titles: 2xl to 3xl
- Strong, masculine, modern appearance

**Body Text**: Open Sans or Roboto (Regular 400, Medium 500)
- Paragraph text: base to lg
- Captions: sm
- Clean, highly legible for service descriptions and testimonials

### Color Palette
**Primary Colors**:
- Black/Dark Gray (#1a1a1a, #2d2d2d): Backgrounds, confidence, masculinity, elegance
- White (#ffffff): Text, cleanliness, professionalism
- Navy Blue (#1a2f5a, #2d4a7c): Trust, professionalism, authority, elegance

**Accent Colors**:
- Lime Green (#a4d65e) OR Soft Orange (#ff8a5b): Freshness, energy, modern vitality
- Use sparingly for CTAs, highlights, icons

### Layout System
**Spacing**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 to py-24 (desktop), py-12 to py-16 (mobile)
- Component spacing: gap-8, gap-12
- Container: max-w-7xl with px-6 to px-8

**Grid Structure**:
- Services: 2-column on tablet, 3-column on desktop
- Testimonials: Single column cards stacked
- Gallery: Masonry or 2-3 column grid for before/after

## Page Sections & Layout

### 1. Hero Section
**Layout**: Full-width, 85vh minimum height
**Content**: 
- Large impactful headline: "Transformá tu imagen. Sentite seguro y auténtico"
- Subtitle: "Soy visagista certificado. Te ayudo a potenciar tu mejor versión con un corte de cabello y barba diseñado para vos"
- Primary CTA: "Reservá tu turno ahora" (prominent, with blur background if over image)
**Background**: High-quality before/after transformation image or professional barber working shot, with dark overlay for text readability

### 2. About Section
**Layout**: Single column, centered, max-w-4xl
**Title**: "No es solo un corte. Es una transformación personal"
**Content**: Personal story emphasizing certified visagismo expertise, working with real men (professionals, students, fathers, entrepreneurs)
**Visual**: Optional secondary image or icon set representing different client types

### 3. Services Section
**Layout**: Grid layout - 2 columns (md), 3-4 columns (lg)
**Title**: "Servicios personalizados para tu mejor versión"
**Services Cards**:
- ✂️ Corte masculino con visagismo
- 🧔 Diseño y arreglo de barba
- 💇‍♂️ Asesoría personalizada de imagen
- 🔁 Pack cambio de look completo

Each card: Icon (scissors, razor, clippers), service name, brief description
**CTA**: "Consultá por combos y promociones"

### 4. Testimonials Section
**Layout**: Cards, stacked or 2-column on desktop
**Title**: "Lo que dicen mis clientes"
**Content**: Three testimonials from Marcos (35), Luciano (28), Diego (42) with their quotes about confidence and transformation
**Styling**: Clean cards with quotation marks, name, age

### 5. Before/After Gallery
**Layout**: Masonry grid or 2-3 column equal-height grid
**Title**: "Mirá los resultados reales"
**Subtitle**: "Antes y después que hablan por sí solos"
**Images**: Multiple before/after transformation photos, high-quality, professional presentation
**Treatment**: Hover effects showing transformation details, or side-by-side comparisons

### 6. Contact/Booking Section
**Layout**: Centered, focused design
**Title**: "¿Listo para tu cambio?"
**Content**:
- WhatsApp booking CTA (primary)
- Location information
- Business hours
- "Agenda tu turno fácil y rápido por WhatsApp"
**Button**: WhatsApp icon + "Reservar por WhatsApp"

### 7. Final CTA Section
**Layout**: Full-width, centered, impactful
**Copy**: "Tu mejor versión empieza con un corte. No postergues más, reservá ahora tu turno y empezá a verte como querés"
**CTA**: Large, prominent "¡Reservá tu lugar ahora!" button
**Background**: Subtle texture or complementary image

## Visual Style

**Aesthetic**: Masculine, modern, elegant but accessible
**Photography**: High-resolution before/after shots, confident men, professional barber tools (razors, scissors, clippers, towels) with sophisticated styling
**Iconography**: Simple, minimalist line icons for services
**Lines & Shapes**: Clean, straight lines, sharp edges, rectangular cards
**Backgrounds**: Dark with strategic use of white/light sections for contrast

## Component Library

**Buttons**: 
- Primary: Navy blue or lime green background, white text, px-8 py-4, rounded-lg
- Blur treatment when over images
- No custom hover states needed

**Cards**: 
- Service cards: Dark background, white text, icon at top, centered content
- Testimonial cards: Lighter background, bordered or subtle shadow
- Padding: p-6 to p-8

**Images**:
- Hero: Large transformation image with dark overlay (opacity-40 to opacity-60)
- Gallery: Professional before/after shots, minimum 6-8 transformations
- About: Optional professional headshot or workspace image

**Icons**: Use Font Awesome or Heroicons for service icons (scissors, razor, person, sparkle)

## Accessibility
- High contrast: white text on dark backgrounds, dark text on white sections
- Readable font sizes (minimum 16px for body)
- Clear focus states for keyboard navigation
- Alt text for all transformation images
- Semantic HTML structure

## Mobile Responsiveness
- Hero: Full viewport on mobile, maintain text readability
- Services: Stack to single column on mobile
- Gallery: 1 column on mobile, 2 on tablet, 3 on desktop
- Consistent padding reduction on smaller screens (py-12 instead of py-20)
- Touch-friendly button sizes (minimum 44x44px)