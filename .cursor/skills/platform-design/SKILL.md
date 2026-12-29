---
name: platform-design
description: Apply the visual identity, design tokens, typography, accessibility, and responsive layout rules for the system design learning platform. Use when creating or modifying pages, shared UI components, layouts, styling, navigation, or visual quality for this platform.
---

# Platform Design

## 1. Design Philosophy

### 1.1 Visual identity

Create a premium technical learning experience.

The visual language should communicate:

- Engineering precision.
- Technical depth.
- Clarity.
- Trust.
- Modern software architecture.

Avoid:
- Generic AI landing page aesthetics.
- Excessive gradients.
- Unnecessary glassmorphism.
- Random decorative elements.
- Excessive rounded cards.
- Large empty hero sections.
- Excessive animations.
- Inconsistent spacing.
- Oversized typography everywhere.

Do not use a card for every piece of content.

Use typography, spacing, borders, backgrounds, and visual hierarchy to structure information.

### 1.2 Design consistency

Establish design tokens for:

- Colors.
- Typography.
- Spacing.
- Border radii.
- Shadows.
- Content widths.
- Breakpoints.
- Animation durations.

Use CSS variables and Tailwind theme configuration.

Avoid arbitrary values scattered throughout components.

### 1.3 Typography

Technical content must be comfortable to read.

Use:
- A highly readable sans-serif for general content.
- A monospace font for code and technical identifiers.
- Clear heading hierarchy.
- Comfortable line height.
- Controlled paragraph width.
- Consistent heading spacing.

Do not make long educational articles too wide.

Keep diagrams compact. Put the main interactive controls directly under the visual they change.

---

## 2. Accessibility

All interactive features must be accessible.

Requirements:

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Accessible form labels.
- Sufficient color contrast.
- Reduced-motion support.
- Screen-reader-friendly descriptions for diagrams.
- Keyboard-accessible simulation controls.

Do not communicate system state through color alone.

---

## 3. Responsive Design

Support:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Educational pages should adapt intelligently.

Desktop:
- Sidebar navigation.
- Main reading column.
- Optional table of contents.

Tablet:
- Collapsible navigation.
- Optimized reading width.

Mobile:
- Compact navigation.
- Full-width reading area.
- Horizontally scrollable technical diagrams when necessary.
- Touch-friendly simulation controls.

Never simply shrink desktop layouts to fit mobile screens.

---

## 4. Visual Quality Review

Before considering a page complete, evaluate:

### Design
- Is the visual hierarchy clear?
- Does the page feel professionally designed?
- Are typography and spacing consistent?
- Are colors meaningful?
- Is the interface visually balanced?
