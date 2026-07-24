---
name: CyberCore Design System
colors:
  surface: '#121317'
  surface-dim: '#121317'
  surface-bright: '#38393e'
  surface-container-lowest: '#0d0e12'
  surface-container-low: '#1a1b20'
  surface-container: '#1f1f24'
  surface-container-high: '#292a2e'
  surface-container-highest: '#343439'
  on-surface: '#e3e2e8'
  on-surface-variant: '#baccb0'
  inverse-surface: '#e3e2e8'
  inverse-on-surface: '#2f3035'
  outline: '#85967c'
  outline-variant: '#3c4b35'
  surface-tint: '#2ae500'
  primary: '#efffe3'
  on-primary: '#053900'
  primary-container: '#39ff14'
  on-primary-container: '#107100'
  inverse-primary: '#106e00'
  secondary: '#44e2d7'
  on-secondary: '#003734'
  secondary-container: '#00c5bb'
  on-secondary-container: '#004c48'
  tertiary: '#fff8f7'
  on-tertiary: '#442927'
  tertiary-container: '#ffd3ce'
  on-tertiary-container: '#7a5955'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#79ff5b'
  primary-fixed-dim: '#2ae500'
  on-primary-fixed: '#022100'
  on-primary-fixed-variant: '#095300'
  secondary-fixed: '#62f9ee'
  secondary-fixed-dim: '#3cdcd1'
  on-secondary-fixed: '#00201e'
  on-secondary-fixed-variant: '#00504b'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#e7bdb8'
  on-tertiary-fixed: '#2c1513'
  on-tertiary-fixed-variant: '#5d3f3c'
  background: '#121317'
  on-background: '#e3e2e8'
  surface-variant: '#343439'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  technical-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
  technical-xs:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.2'
  price-display:
    fontFamily: JetBrains Mono
    fontSize: 20px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  grid-margin: 2rem
  gutter: 1.5rem
  stack-sm: 0.5rem
  stack-md: 1rem
  section-gap: 4rem
---

## Brand & Style
The design system is built for a premium, high-performance PC configuration environment. It evokes a "command center" aesthetic, blending the precision of industrial engineering with the vibrant energy of gaming culture.

The visual style is **Corporate Modern meets Cyber-Technical**. It utilizes a dark-mode-first approach with high-contrast neon accents to guide the user through complex technical choices. Key stylistic hallmarks include:
- **Technical Precision:** Use of subtle grid overlays and micro-details that mimic architectural blueprints or circuit boards.
- **Glassmorphism & Depth:** Frosted obsidian surfaces provide a sense of layered complexity and luxury.
- **Performance-Driven:** UI elements feel lightweight and fast, using sharp geometry and intentional spacing to manage data density.

## Colors
The palette is rooted in an "Obsidian & Neon" theme. The primary background uses `neutral_color_hex` to ensure infinite depth, while `surface_color_hex` defines the functional containers.

- **Primary Neon (#39FF14):** Used exclusively for high-priority actions, "In-Stock" indicators, and successful compatibility states.
- **Secondary Cyan (#66FCF1):** Utilized for secondary technical data points, such as wattage or specific clock speeds, providing a cooling counter-balance to the neon green.
- **Surface Tiers:** Backgrounds transition from absolute black (#0B0C10) to a deep slate (#1F2833) for cards, and a lighter gray (#45A29E) for borders and dividers to maintain visibility in low-light environments.

## Typography
This design system employs a dual-font strategy to distinguish between narrative content and technical data.

- **Inter:** The primary sans-serif for UI labels, titles, and descriptions. Its neutral, modern character ensures high legibility against dark backgrounds.
- **JetBrains Mono:** Reserved for "hard data." This includes price points, SKU numbers, power consumption (Watts), and hardware specifications. The monospaced nature emphasizes the "industrial/engineering" feel of building a PC.
- **Styling:** Use uppercase for technical labels to enhance the "interface" look. Headlines should use tighter letter-spacing for a more aggressive, premium feel.

## Layout & Spacing
The layout follows a **Fixed Grid** model for desktop to maintain a professional "instrument panel" feel, while transitioning to a fluid stack for mobile.

- **Desktop (1440px+):** 12-column grid. The 'Current Build' sidebar is persistent on the right (3 columns). Main content area occupies 9 columns.
- **Component Spacing:** Use an 8px base unit. Product cards should have generous internal padding (24px) to prevent data-heavy specs from feeling cluttered.
- **Background Details:** Implement a subtle 32px repeating dot-grid or cross-hair pattern across the main background to reinforce the "blueprint" aesthetic.

## Elevation & Depth
Depth is created through **Tonal Layering** and **Glassmorphism**, rather than traditional drop shadows.

- **Level 0 (Base):** Absolute black (#0B0C10).
- **Level 1 (Main Surfaces):** Deep obsidian (#1F2833).
- **Level 2 (Overlays/Modals):** Glassmorphic panels with a 12px backdrop blur and 10% white opacity tint.
- **Outlines:** Instead of shadows, use 1px "technical" borders. Active items use the primary neon green; inactive items use a subtle slate (#45A29E) border at 30% opacity.

## Shapes
The shape language is primarily **Soft (4px - 8px)**. While a full sharp-edge (0px) style is too brutalist, a minimal radius maintains the high-tech precision while feeling modern.

- **Cards & Inputs:** 4px radius (Standard).
- **Primary Buttons:** 2px radius or sharp corners for a more "military-grade" feel.
- **Status Tags:** Pill-shaped (fully rounded) to contrast against the rigid structural elements.

## Components
### Primary Actions (Buttons)
High-contrast blocks. Use `#39FF14` background with black text for the main "Add to Build" or "Next Step" actions. Hover states should include a subtle outer glow (neon bloom).

### Product Cards
Priority is given to the image and compatibility. The "Compatibility Status" tag should be fixed at the top-right of the card. Price and Wattage should be at the bottom, using the monospaced technical font.

### Horizontal Stepper
Connecting lines between steps should be thin (1px) slate. Completed steps turn primary green with a checkmark icon. The active step should have a "pulsing" neon underline.

### Persistent Sidebar (Build Summary)
The sidebar uses a glassmorphic background to separate it from the scrolling content. Wattage should be visualized with a progress bar indicating the remaining headroom of the selected Power Supply.

### Inputs & Selectors
Dark-filled inputs with neon-green focus borders. Use monospaced fonts for numerical input fields (e.g., budget filters).