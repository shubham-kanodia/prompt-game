# UI Design Specification: Retro AI Crime Thriller

## 1. Core Visual Identity
* **Theme:** Crisp Retro Monochrome / Digital Noir.
* **Concept:** Blending classic 1940s film noir tension with early 1980s monochrome computer interfaces (e.g., early Macintosh, MS-DOS, or Unix terminals).
* **Rule of Thumb:** No anti-aliasing on UI elements. Everything must be razor-sharp.

## 2. Color Palette
Strict 1-bit monochrome style to maintain the "crisp" requirement.
* **Primary Background:** Pure Black (`#000000`)
* **Primary Foreground/Text:** Pure White (`#FFFFFF`)
* **Dithering:** Instead of grey tones, use 1-bit pixel dithering patterns (checkerboards, stippling) to create the illusion of shading and depth without breaking the two-color constraint.

## 3. Typography
* **Primary Font (Dialogue & Terminals):** A sharp monospace font (e.g., *IBM Plex Mono*, *Courier Prime*, or a pixel font like *VT323*).
* **Header Font (Titles & Evidence):** A bold, high-impact sans-serif or a retro typewriter font with hard edges.
* **Styling:** All text must be alias-rendered (no blurring). Use uppercase for primary UI labels and headers to emphasize the retro, mechanical feel.

## 4. Key UI Components
### Window Frames & Borders
* 1px to 2px solid white borders against black backgrounds.
* Sharp 90-degree corners. Absolutely no rounded edges (`border-radius: 0`).
* Optional: Drop shadows made of solid dithered patterns slightly offset from the windows.

### Buttons
* **Default:** Black background, white 1px border, white text.
* **Hover/Focus State:** Color inversion (White background, black text). Instant transition, no smooth fade animations.

### Dialogue / Interrogation Terminal
* **Suspect Portrait:** High-contrast, dithered (1-bit pixel art or heavily thresholded real images) black and white portraits of the AI agents.
* **Text Box:** Looks like a command-line interface or an old police teletype machine.
* **Cursor:** A blinking solid white block (`█`) at the end of the AI's actively typing dialogue.

### Evidence Board & Inventory
* Rendered as a grid of crisp white wireframe boxes.
* Selected evidence inverts to a solid white block with black internal detailing.
* Connections between evidence are drawn with strict orthogonal (90-degree) solid white lines.

## 5. Screen Layouts
### 5.1 Main Menu
* Minimalist. A large, jagged retro title spanning the top.
* A vertical list of options (NEW CASE, DOSSIER, QUIT) centered at the bottom.
* Pure black background with a very subtle, slowly scrolling grid.

### 5.2 Interrogation Interface (The Core Loop)
* **Left Pane (30%):** Suspect vital stats, stress meter (represented by a digital block gauge: `[████░░░]`), and their thresholded portrait.
* **Right Pane (70%):** The dialogue stream. Text types out character-by-character to simulate real-time AI generation and old terminal speeds.
* **Bottom Bar:** Player input area (prompting the AI) containing an active blinking cursor, bracketed by angle brackets `> [ TYPE INQUIRY HERE ]`.
