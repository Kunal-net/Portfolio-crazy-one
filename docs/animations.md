
# ANIMATION SPECIFICATION — KUNAL PORTFOLIO

## 1. Objective

Recreate the immersive scrolling experience of the D.A.D. reference website.

The website must feel like one continuous animated Japanese ink-wash illustration.

Animation is a core part of the design, not an optional enhancement.

## 2. Recommended Technologies

- GSAP
- GSAP ScrollTrigger
- Lenis
- Framer Motion only where appropriate

GSAP and ScrollTrigger should handle the main scroll-driven animation system.

Avoid overlapping animation responsibilities between libraries.

## 3. Smooth Scrolling

Implement smooth scrolling.

Requirements:
- Natural scrolling feel.
- No excessive smoothing.
- No noticeable input lag.
- Consistent scroll behaviour.
- Proper synchronization with ScrollTrigger.

Respect reduced-motion preferences.

## 4. Parallax System

Use multiple illustration layers.

Different layers should move at different speeds.

Potential layers:
- Foreground branches.
- Background mountains.
- Character illustration.
- Circular halo.
- Red sun.
- Floating petals.
- Foreground ink strokes.

The parallax effect should create depth without making the website distracting.

## 5. Hero Animations

The hero should have a carefully choreographed entrance.

Suggested sequence:
1. Background paper texture appears.
2. Mountain layers fade into view.
3. Circular halo reveals itself.
4. Character enters with subtle movement.
5. KUNAL typography reveals.
6. Supporting text appears.
7. Cherry blossoms and petals begin moving.

Avoid excessive bouncing or exaggerated motion.

## 6. Cherry Blossom Animation

Create a continuous falling-petal effect.

Requirements:
- Natural falling movement.
- Different petal sizes.
- Different speeds.
- Slight rotation.
- Subtle horizontal drift.
- Randomized starting positions.

Petals must not obstruct important text.

Keep the number of particles optimized.

## 7. Scroll-Triggered Animations

Use ScrollTrigger for:
- Project section entrances.
- Typography reveals.
- Background movement.
- Illustration transitions.
- Foreground and background parallax.
- Section-based animation timelines.

Animations should be connected to scroll progress where appropriate.

## 8. Project Transitions

Each project should receive its own visual moment.

Use:
- Large numbered identifiers.
- Text reveals.
- Illustration movement.
- Background transitions.
- Subtle image parallax.

Maintain the alternating project composition.

Do not animate every element independently without purpose.

## 9. Section Transitions

Avoid abrupt visual changes between sections.

Use:
- Continuous landscape illustrations.
- Layered mountain movement.
- Ink strokes.
- Cherry blossom branches.
- Mist and atmospheric elements.

Sections should feel visually connected.

## 10. Footer Animation

The footer should create a cinematic ending.

Use:
- Dark landscape reveal.
- Moon appearance.
- Subtle branch movement.
- Closing typography reveal.
- Minimal contact-link animation.

## 11. Performance Requirements

- Avoid excessive DOM particles.
- Prefer optimized assets.
- Avoid unnecessary scroll event listeners.
- Prevent layout shifts.
- Avoid animation jank.
- Clean up ScrollTriggers when components unmount.
- Support reduced-motion preferences.
- Ensure mobile performance.

## 12. Animation Acceptance Criteria

The result must be evaluated through an actual scrolling screen recording.

Check:
- Smoothness.
- Timing.
- Parallax depth.
- Transition quality.
- Text readability.
- Mobile performance.
- Visual similarity to the reference.

Do not consider animations complete merely because GSAP has been installed.
