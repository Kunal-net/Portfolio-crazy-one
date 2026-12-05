
# TECHNICAL ARCHITECTURE — KUNAL PORTFOLIO

## 1. Objective

Define a maintainable architecture for the portfolio while preserving the approved visual design.

The architecture must support:
- Complex scroll animations.
- Independent illustration layers.
- Reusable project sections.
- Responsive layouts.
- Optimized asset loading.

## 2. Technology Stack

Preferred technologies:

- Next.js
- React
- TypeScript
- Tailwind CSS
- GSAP
- GSAP ScrollTrigger
- Lenis
- Framer Motion where necessary
- Lucide Icons

Inspect the existing repository before selecting or installing dependencies.

Do not replace an existing working stack without approval.

## 3. Component Architecture

Suggested component organization:

src/
├── app/
├── components/
│   ├── layout/
│   │   ├── Navbar
│   │   └── Footer
│   ├── hero/
│   │   ├── HeroSection
│   │   ├── CharacterIllustration
│   │   └── HeroLandscape
│   ├── about/
│   │   └── AboutSection
│   ├── projects/
│   │   ├── ProjectsSection
│   │   ├── ProjectShowcase
│   │   └── ProjectDetails
│   ├── animations/
│   │   ├── SmoothScroll
│   │   ├── ParallaxLayer
│   │   └── FallingPetals
│   └── shared/
├── hooks/
├── data/
├── styles/
└── lib/

This is a proposed structure. Adapt it to the existing framework conventions.

## 4. Animation Architecture

Use GSAP and ScrollTrigger for:
- Scroll-driven animations.
- Parallax layers.
- Section transitions.
- Timeline sequencing.
- Text reveals.

Use Lenis for smooth scrolling.

Framer Motion may be used for isolated component interactions.

Avoid multiple libraries controlling the same animation.

## 5. Data Architecture

Keep project content separate from presentation components.

Project data should include:
- Project ID.
- Project title.
- Description.
- Technology list.
- Repository URL.
- Preview image.
- Optional detailed project information.

Do not hardcode project content throughout multiple components.

## 6. Asset Architecture

All visual assets should be stored under:

public/assets/

Use descriptive filenames and organize them by category.

Do not embed large image files directly into components.

## 7. Performance

Requirements:
- Lazy-load below-the-fold images where appropriate.
- Optimize image formats.
- Avoid unnecessary React re-renders.
- Keep animations GPU-friendly.
- Avoid excessive DOM elements.
- Clean up animation instances.
- Avoid layout shifts.
- Maintain smooth scrolling.

## 8. Accessibility

- Use semantic HTML.
- Provide meaningful image alt text.
- Maintain readable contrast.
- Ensure keyboard navigation.
- Provide accessible links.
- Respect reduced-motion preferences.

## 9. Maintainability

- Use reusable components.
- Keep animation logic organized.
- Avoid unnecessary abstractions.
- Keep dependencies minimal.
- Maintain consistent naming conventions.
- Document complex animation timelines.
