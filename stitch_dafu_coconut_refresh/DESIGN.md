```markdown
# Design System Document: Tropical Editorial Excellence

## 1. Overview & Creative North Star: "The Verdant High-Life"
This design system is not a utility; it is an atmosphere. To capture the essence of a premium Tanzanian coconut water brand, we move away from the "standard SaaS" aesthetic toward a **High-End Editorial** experience. 

The Creative North Star is **"Verdant High-Life."** This concept blends the raw, organic energy of the tropics with the sophisticated restraint of a luxury lifestyle magazine. We achieve this through:
*   **Intentional Asymmetry:** Breaking the rigid 12-column grid to allow elements to "breathe" like palm fronds in the wind.
*   **Tonal Depth:** Replacing harsh lines with soft, layered surfaces that mimic the translucency of coconut water.
*   **Bento-Grid Fluidity:** Using modular layouts that feel like a curated collection of health and vitality rather than a data table.

---

## 2. Colors & Surface Philosophy
The palette is rooted in the Tanzanian landscape—sun-drenched creams, lush vegetation, and crystalline water.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to define sections. We define boundaries through **Background Tonal Shifts**. For instance, a `surface-container-low` section should sit directly against a `background` base. If an element needs separation, use white space or a change in surface tier, never a stroke.

### Surface Hierarchy & Layering
Treat the UI as a physical stack of organic materials.
*   **Base (`background` #fafaf5):** The "sand"—your expansive, breathable canvas.
*   **Layer 1 (`surface-container-low` #f4f4ef):** Subtle grouping for secondary content.
*   **Layer 2 (`surface-container-highest` #e3e3de):** High-priority interactive modules or "Bento" tiles.

### The "Glass & Gradient" Rule
To evoke hydration, use **Glassmorphism** for floating navigation or overlay cards. 
*   **Spec:** `surface` color at 70% opacity + 20px Backdrop Blur.
*   **Signature Textures:** Apply a subtle radial gradient transitioning from `primary` (#0d631b) to `primary_container` (#2e7d32) on hero CTAs to give them a "living" organic depth.

---

## 3. Typography: The Pulse of Energy
We use a high-contrast scale to create an editorial "rhythm."

*   **Display & Headlines (Plus Jakarta Sans):** These are our "Chunky" anchors. Use `display-lg` and `headline-lg` with tight letter-spacing (-2%) to create a sense of bold, health-focused authority. This font represents the "shell" of the coconut—strong and present.
*   **Body & Labels (Inter):** The "water"—clear, fluid, and effortless. Use `body-lg` for primary storytelling. Ensure line heights are generous (1.6x) to maintain the "airy" tropical feel.
*   **Hierarchy Note:** Always pair a `display-lg` headline with a `title-sm` eyebrow in `secondary` gold (#775a00) for a premium, labeled-by-hand look.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are too "digital" for this brand. We use natural physics.

*   **The Layering Principle:** Depth is achieved by "stacking." Place a `surface_container_lowest` (#ffffff) card on a `surface_container_low` (#f4f4ef) background. The 1% shift in value creates a "soft lift" that feels architectural.
*   **Ambient Shadows:** If a floating element (like a product modal) is required, use an "Ambient Glow": 
    *   **Blur:** 40px | **Opacity:** 6% | **Color:** `on_surface` (#1a1c19).
*   **The "Ghost Border" Fallback:** Only for high-density inputs. Use `outline_variant` (#bfcaba) at 15% opacity. If you can see the line clearly, it’s too heavy.

---

## 5. Components & Interface Elements

### Buttons (The "Energy Pulse")
*   **Primary:** `primary` (#0d631b) fill with `on_primary` text. Use `rounded-full` (9999px) for a friendly, organic feel. 
*   **Secondary:** `secondary_container` (#fdc411) fill. This is the "Sunshine" button—reserved for high-conversion "Buy Now" moments.
*   **Tertiary:** No fill, `tertiary` text (#006153). Interaction state: A subtle `surface_variant` background bleed on hover.

### Cards & Bento Tiles
*   **Rule:** Forbid divider lines.
*   **Layout:** Use `rounded-xl` (3rem) for large bento tiles.
*   **Content:** Group related info using vertical white space (32px - 48px). Use `surface_container` for the card background to distinguish it from the `background` page.

### Inputs & Fields
*   **Style:** Minimalist. No bottom line. Use a `surface_container_high` fill with `rounded-sm` corners.
*   **Focus State:** Transition the background to `white` and add a 2px `primary` "glow" (not a sharp stroke).

### Tropical Signature Components
*   **Hydration Progress Bar:** A custom thick bar using `tertiary_fixed_dim` (#44ddc1) with a "water droplet" mask that fills as the user scrolls.
*   **Organic Image Masks:** Never use sharp-cornered photos. All imagery should use "Organic Blobs" or the `rounded-xl` scale to mimic the curves of nature.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical layouts. Let an image of a palm leaf bleed off the edge of the screen.
*   **Do** use "Breathing Room." If you think there’s enough whitespace, add 20% more.
*   **Do** use `tertiary` (#006153) for hydration-related stats or "Freshness" indicators.

### Don't:
*   **Don't** use pure black for text. Always use `on_surface` (#1a1c19) to keep the "soft-sunlight" vibe.
*   **Don't** use sharp `0px` corners. The tropics have no right angles.
*   **Don't** use "Data-Heavy" tables. Convert all data into visual Bento grids or Chips.
*   **Don't** use traditional "Loading Spinners." Use a pulsing coconut icon or a flowing water-wave animation.

---

## 7. Motion & Interaction
*   **Surface Transitions:** When containers appear, use a "Rising Mist" effect—a subtle upward slide (10px) combined with a fade-in.
*   **Easing:** Use a `cubic-bezier(0.34, 1.56, 0.64, 1)` for a "bouncy," high-energy organic feel on all hover states.```