# Quizen Emblem: Design Concept PRD

Version 1.0 | Companion to the Quizen app PRD | Platform: Android first, iOS later

---

## 1. Purpose

Turn the hand-drawn sketch into a production-ready brand emblem for Quizen. The emblem is the core visual identity of the app: app icon, splash screen, onboarding hero, profile badge and level-up artwork.

This document describes what the sketch contains, how each part is interpreted, and exactly what must be produced.

---

## 2. Sketch Analysis

The sketch was photographed rotated 90 degrees. Treat the design as upright when producing the final artwork, with the lightning bolt at the bottom and the glyph ring reading around the circle.

### 2.1 Structure observed

- **Outer double ring:** two concentric, slightly imperfect circles forming a coin or seal border
- **Central frame:** three thick beveled bars arranged as an open hexagon or bracket, with a deliberate gap
- **Lightning bolt:** a sharp jagged bolt striking through the gap of the central frame, the dominant focal point
- **Surrounding glyph ring:** small icons arranged around the inside of the ring

### 2.2 Glyphs observed and proposed meaning

These readings are interpretations of rough sketching and need confirmation from the creator.

| Sketch element | Proposed meaning | Segment |
|----------------|------------------|---------|
| Small stacked drum or cylinder shape | Database cylinder | Database |
| Boxes connected by arrows (flowchart) | Algorithm flow | Algorithms |
| Two small node-and-link trees | Tree or graph | Data Structures |
| Circuit or binary-like cluster | Neural network or chip | AI and ML |
| Equation fragment with asterisk and equals sign | Math notation | Math |
| Oval with an inner symbol | Mind or globe | Psychology or Philosophy |
| Hand or pen holding a device | Action and control | Self-control or Negotiation |
| Curved sparks or lines near the cylinder | Energy or connection | Decorative accent |

### 2.3 Gap to resolve

The sketch shows roughly seven or eight glyphs while the app has nine segments. The final emblem must carry exactly nine glyphs, one per segment, in this proposed order clockwise from the top: Data Structures, Algorithms, Database, AI and ML, Negotiation, Self-control, Philosophy, Psychology, Math.

---

## 3. Concept and Meaning

- **Ring and seal:** a badge of mastery, like a coin or crest earned through practice
- **Open hexagonal frame:** the knowledge container, deliberately incomplete to show learning is never finished
- **Lightning bolt:** speed and energy, tying to the 30-second timer and the XP system
- **Nine glyphs:** the nine segments, all orbiting the same core

Concept line: **Nine disciplines. One spark.**

---

## 4. Deliverables

1. **Primary emblem:** full detail with ring, frame, bolt and nine glyphs
2. **Simplified mark:** ring, frame and bolt only, used at small sizes
3. **App icon:** adaptive Android icon with foreground and background layers (foreground 108x108 dp canvas, safe zone 66 dp circle), plus a monochrome themed icon layer
4. **Splash screen artwork:** bolt strike animation revealing the emblem
5. **Profile and level badges:** emblem ring recolored per level tier
6. **Wordmark lockup:** emblem with the text Quizen, horizontal and stacked versions
7. **Formats:** SVG master, PNG exports at 48, 96, 192, 512 and 1024 px, plus a transparent background version

---

## 5. Visual Style

- Sharp, confident line work that keeps the hand-drawn energy: slightly imperfect strokes are acceptable on the outer ring only
- Beveled, dimensional central frame bars with a subtle highlight edge
- Glyphs are simple monoline icons with consistent stroke weight, equal visual size and equal spacing around the ring
- Bolt is the brightest and highest-contrast element
- Soft glow behind the bolt in dark mode; flat clean shading in light mode

---

## 6. Color System

### Dark mode emblem

| Element | Color |
|---------|-------|
| Background | #0B1020 |
| Outer ring | #6C8CFF |
| Frame bars | #1E2640 with #C9D1EE highlight edge |
| Bolt | #FBBF24 with soft glow |
| Glyphs | #F5F7FF |

### Light mode emblem

| Element | Color |
|---------|-------|
| Background | #FFFFFF |
| Outer ring | #3B5BDB |
| Frame bars | #E8ECF8 with #38425F edge |
| Bolt | #B45309 |
| Glyphs | #0B1020 |

### Readability rule (applies everywhere the emblem appears)

- Glyphs and any text must never be dark on a dark background or faded in either mode
- Minimum contrast of 4.5:1 for glyphs against their background
- Glyph opacity never below 85 percent
- Any text near the emblem (the wordmark, level labels) uses the primary text token for the current theme

---

## 7. Per-Segment Accent Colors

Each of the nine glyphs gets a unique accent used when its segment is active on the Home screen, so the emblem doubles as a segment map.

| Segment | Accent |
|---------|--------|
| Data Structures | #4ADE80 |
| Algorithms | #38BDF8 |
| Database | #F59E0B |
| AI and ML | #A78BFA |
| Negotiation | #F472B6 |
| Self-control | #FB7185 |
| Philosophy | #2DD4BF |
| Psychology | #FACC15 |
| Math | #6C8CFF |

Light mode uses a darker variant of each accent that still meets 4.5:1 contrast on white.

---

## 8. Usage in the App

- **App icon:** simplified mark on a solid dark background, bolt centered
- **Splash:** emblem draws in ring first, then glyphs fade in clockwise, then the bolt strikes with a brief flash (under 2 seconds total)
- **Home header and profile:** small simplified mark next to the user's level
- **Level-up screen:** emblem ring fills with the new level's color and the bolt pulses
- **Segment cards:** the matching glyph from the emblem is reused as the card icon for visual consistency
- **Empty states and results:** emblem watermark at low prominence, never behind text without a solid scrim

---

## 9. Size and Legibility Requirements

- Full emblem legible at 192 px and above
- Below 96 px use the simplified mark only
- Minimum clear space around the emblem equals the height of the central frame gap
- Do not stretch, rotate, recolor outside the defined palette or place on busy imagery

---

## 10. Animation Spec

- **Idle:** glyph ring rotates very slowly (one turn per 60 seconds), the bolt has a faint pulse
- **Strike:** bolt scales in with a quick flash, 300 ms
- **Level up:** ring sweep fill, 800 ms
- Respect the system reduced-motion setting by disabling rotation and pulses

---

## 11. Acceptance Criteria

- Exactly nine glyphs, evenly spaced, one per segment
- Passes the contrast and opacity rules in dark and light mode
- Reads clearly at 48 px as the simplified mark
- Adaptive Android icon renders correctly in circle, squircle and rounded-square masks
- SVG master delivered with named layers: ring, frame, bolt, glyphs

---

## 12. Open Questions

1. Confirm the glyph interpretations in Section 2.2, especially the oval and the hand-with-device shapes
2. Confirm the nine-glyph order or provide a preferred one
3. Keep the rough hand-drawn character in the final linework or go fully clean and geometric
4. Confirm whether the bolt should stay yellow-gold or follow each theme's accent
