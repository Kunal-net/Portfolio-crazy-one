
# ASSET MANAGEMENT — KUNAL PORTFOLIO

## 1. Objective

Maintain a consistent visual asset library for the Japanese ink-wash portfolio.

All visual assets must support the approved design reference.

## 2. Asset Directory

Recommended structure:

public/
└── assets/
    ├── character/
    ├── landscapes/
    ├── cherry-blossoms/
    ├── atmospheric/
    ├── textures/
    ├── projects/
    └── icons/

## 3. Character Assets

### character.png
Purpose:
Main anime character illustration.

Usage:
Hero section.

Requirements:
- Preserve original proportions.
- Avoid unnecessary cropping.
- Use high-resolution source.
- Maintain transparent background if available.

### halo_circle.png
Purpose:
Circular ink-wash halo behind the character.

Usage:
Hero section.

The halo and character should be separate layers for independent parallax.

## 4. Landscape Assets

### mountains_bg.png
Purpose:
Background mountain layers.

### mountain_fuji.png
Purpose:
Large mountain illustration.

### pagoda.png
Purpose:
Japanese architectural decoration.

### waterfall_cliff.png
Purpose:
Mid-page visual composition.

### house_lake.png
Purpose:
Lakeside landscape illustration.

### torii.png
Purpose:
Torii gate and character scene.

### moon_scene.png
Purpose:
Moonlit foreground illustration.

## 5. Cherry Blossom Assets

### cherry_branch_top.png
Purpose:
Top hero decoration.

### cherry_branch_mid.png
Purpose:
Mid-page decoration.

### petals.png
Purpose:
Floating petal animation.

Petals should be independently positioned and animated.

## 6. Atmospheric Assets

### red_sun.png
Purpose:
Hero landscape.

### moon.png
Purpose:
Moon illustration.

### mist.png
Purpose:
Atmospheric depth.

### brush_wave.png
Purpose:
Foreground and section transitions.

### paper_texture.png
Purpose:
Global background texture.

## 7. Project Assets

Directory:

public/assets/projects/

Expected files:

- axiom-preview.png
- house-price-preview.png
- placement-preview.png
- movie-recommendation-preview.png

Only use real screenshots or approved project-specific artwork.

Do not create fake product screenshots.

## 8. Asset Handling Rules

- Preserve original image quality.
- Optimize large images.
- Prefer transparent PNG or WebP for illustrations.
- Use SVG for appropriate vector graphics.
- Avoid unnecessary image duplication.
- Use descriptive filenames.
- Preserve aspect ratios.
- Avoid stretching images.
- Use appropriate responsive image sizing.

## 9. Layering Strategy

Where possible, keep:
- Background mountains.
- Foreground mountains.
- Character.
- Halo.
- Branches.
- Petals.
- Sun and moon.

As separate image layers.

This allows independent movement and parallax animation.

## 10. Asset Verification

Before implementation:
1. Inspect every supplied asset.
2. Verify its filename.
3. Verify its transparency.
4. Verify its dimensions.
5. Verify its visual quality.
6. Document its intended placement.

Never assume an asset exists simply because it is listed here.
