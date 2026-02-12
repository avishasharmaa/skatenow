# Purple/Blue Theme - Design System

## Color Palette

```css
:root {
    --primary: #0066ff;           /* Bright Blue - Buttons, Links, Accents */
    --primary-dark: #0052cc;      /* Navy Blue - Hover States, Dark Accents */
    --secondary: #6f42c1;         /* Purple - Gradient, Secondary Accents */
    --text: #1a1a1a;              /* Almost Black - Body Text */
    --text-light: #666;           /* Gray - Secondary Text, Captions */
    --bg-light: #f5f3ff;          /* Light Purple - Section Backgrounds */
    --border: #e8e8e8;            /* Light Gray - Borders, Dividers */
}
```

### Color Usage:
- **Primary Blue (#0066ff)**: CTAs, links, primary buttons, step badges
- **Primary Dark (#0052cc)**: Button hover states, emphasis
- **Secondary Purple (#6f42c1)**: Gradient accents, hero backgrounds
- **Light Purple (#f5f3ff)**: Section backgrounds, form containers
- **Borders (#e8e8e8)**: Card borders, dividers between elements
- **Text (#1a1a1a)**: Main body copy, headings
- **Text Light (#666)**: Secondary text, descriptions

---

## Typography Scale

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| H1 (Hero) | 48px | 800 | Page headlines |
| H2 (Section) | 36-40px | 800 | Major section titles |
| H3 | 20-28px | 700 | Subsection/card titles |
| H4 | 16-18px | 700 | Card headers |
| Body | 14-16px | 400 | Regular text |
| Small | 12-13px | 600 | Labels, captions |

Font Family: `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', Arial, sans-serif`

---

## Component Styles

### Buttons
```css
.btn-primary {
    padding: 12px 28px;
    background-color: #0066ff;
    color: #fff;
    border: none;
    border-radius: 6px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-primary:hover {
    background-color: #0052cc;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
```

### Cards
```css
.card {
    background: #fff;
    padding: 28-40px;
    border: 1px solid #e8e8e8;
    border-radius: 8px;
    transition: all 0.3s ease;
}

.card:hover {
    border-color: #0066ff;
    box-shadow: 0 8px 24px rgba(0, 102, 255, 0.12);
    transform: translateY(-4px);
}
```

### Hero Sections
```css
.hero {
    padding: 80-100px 0;
    background: linear-gradient(135deg, #f5f3ff 0%, #ffffff 100%);
    text-align: center;
}
```

### Section Backgrounds
```css
.section {
    padding: 60-80px 0;
}

.section:nth-child(even) {
    background-color: #f5f3ff;
}
```

### Form Inputs
```css
input, select, textarea {
    padding: 12px;
    border: 1px solid #e8e8e8;
    border-radius: 6px;
    font-size: 14px;
}

input:focus, select:focus, textarea:focus {
    outline: none;
    border-color: #0066ff;
    box-shadow: 0 0 0 3px rgba(0, 102, 255, 0.1);
}
```

---

## Layout System

### Container
- Max-width: 1200px
- Padding: 0 24px (desktop), 0 16px (mobile)

### Spacing
- Section padding: 60-80px vertical
- Card padding: 28-40px
- Gap between items: 16-32px
- Margin bottom (elements): 12-28px

### Breakpoints
- Desktop: 900px+
- Tablet: 768px
- Mobile: 480px and below

---

## Gradients

### Primary Gradient (Hero Sections)
```css
background: linear-gradient(135deg, #f5f3ff 0%, #ffffff 100%);
```

### Accent Gradient (Badges, CTAs)
```css
background: linear-gradient(135deg, #0066ff 0%, #6f42c1 100%);
```

---

## Shadow & Effects

### Hover Shadow (Cards)
```css
box-shadow: 0 8px 24px rgba(0, 102, 255, 0.12);
```

### Focus State
```css
box-shadow: 0 0 0 3px rgba(0, 102, 255, 0.1);
```

### Button Hover
```css
box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
transform: translateY(-2px);
```

---

## Animations

### Transition Duration
- Standard: 0.3s
- Fast: 0.15s
- Slow: 0.5s

### Easing
- Default: `ease`
- Smooth: `ease-in-out`

---

## Responsive Design

### Mobile First Adjustments
- Hero headline: 48px → 36px → 28px
- Section title: 40px → 32px → 26px
- Padding: 24px → 16px
- Card padding: 40px → 28px → 20px
- Grid columns: Auto-fit minmax(280px, 1fr) → Single column

---

## Icon Usage

Used emoji icons for visual interest:
- 🎯 Targeting/Goals
- ⏱️ Time-related
- 🤝 Partnership/Connection
- 📊 Data/Analytics
- ✓ Checkmarks/Validation
- 🔒 Security/Privacy

---

## All Pages Using Theme

| Page | Primary Color | Background | Accents |
|------|---|---|---|
| how-it-works | Blue gradient badges | Light purple sections | Purple accents |
| pricing | Blue for values | Alternating white/light purple | Blue highlights |
| trust | Blue for accents | Light purple sections | Blue left-borders |
| faq | Blue category lines | Light purple section | Blue in contact CTA |
| contact | Blue form focus | Light purple container | Blue submit button |

---

## Theme Applied To

✅ All 5 pages (how-it-works, pricing, trust, faq, contact)
✅ All 5 CSS files (consistent color variables)
✅ Navigation (already blue-themed)
✅ Existing pages (maintain compatibility)

The purple/blue theme is now **system-wide** and easy to customize via CSS variables.
