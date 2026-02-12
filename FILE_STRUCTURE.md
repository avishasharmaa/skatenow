# SkateNow Website - Complete File Structure

## Directory Tree
```
SKATENOW/
├── HTML Pages (13 files)
│   ├── index.html ........................ Homepage - Main landing page
│   ├── skatenow.html ..................... Alternative homepage variant
│   ├── coaches.html ...................... Coaches page - For coach signup/info
│   ├── book.html ......................... Booking page - Interactive coach booking with modal
│   ├── dashboard.html .................... Dashboard prototype - Coach/player dashboard
│   ├── how-it-works.html ................. How It Works page (NEW - Created)
│   ├── pricing.html ...................... Pricing & Business Model page (NEW - Created)
│   ├── trust.html ........................ Trust & Safety page (NEW - Created)
│   ├── rinks.html ........................ Rink Finder page (NEW - Created)
│   ├── faq.html .......................... FAQ page (NEW - Created)
│   ├── contact.html ...................... Contact page (NEW - Created)
│   ├── NAVIGATION_UPDATE_SUMMARY.md ..... This update documentation
│   └── docs/
│       └── strategy.md ................... Business strategy documentation
│
├── Shared Navigation CSS
│   └── navbar.css ........................ Master navigation stylesheet (NEW - Created)
│                                          Used by all 13 HTML pages
│
├── Page-Specific CSS (12 files)
│   ├── index.css ......................... Homepage styling
│   ├── skatenow.css ...................... Alternative homepage styling
│   ├── coaches.css ....................... Coaches page styling
│   ├── book.css .......................... Booking page styling
│   ├── dashboard.css ..................... Dashboard page styling
│   ├── how-it-works.css .................. How It Works styling (NEW - Created)
│   ├── pricing.css ....................... Pricing page styling (NEW - Created)
│   ├── trust.css ......................... Trust & Safety styling (NEW - Created)
│   ├── rinks.css ......................... Rink Finder styling (NEW - Created)
│   ├── faq.css ........................... FAQ page styling (NEW - Created)
│   └── contact.css ....................... Contact page styling (NEW - Created)
│
└── Total: 25 files
    - 13 HTML files
    - 13 CSS files (1 shared + 12 page-specific)
    - 1 strategy document
    - 1 summary document
```

## Page Routing Map

```
Home (/index.html)
├─→ How It Works (/how-it-works.html)
├─→ Coaches (/coaches.html)
├─→ Book (/book.html)
├─→ Dashboard (/dashboard.html)
├─→ Pricing (/pricing.html)
├─→ Trust & Safety (/trust.html)
├─→ Find Rinks (/rinks.html)
├─→ FAQ (/faq.html)
└─→ Contact (/contact.html)

All pages link back to Home and can navigate to any other page
```

## CSS Import Structure

### Shared CSS in All Pages
```html
<link rel="stylesheet" href="navbar.css">
```

### Page-Specific CSS by Page
| Page | CSS File | Lines | Purpose |
|------|----------|-------|---------|
| index.html | index.css | 250+ | Homepage styling |
| skatenow.html | skatenow.css | 250+ | Alt homepage styling |
| coaches.html | coaches.css | 280+ | Coaches page styling |
| book.html | book.css | 300+ | Booking modal styling |
| dashboard.html | dashboard.css | 320+ | Dashboard styling |
| how-it-works.html | how-it-works.css | 280 | Step cards, tech grid |
| pricing.html | pricing.css | 290 | Pricing cards, FAQ |
| trust.html | trust.css | 310 | Trust cards, verification |
| rinks.html | rinks.css | 270 | Rink cards, search form |
| faq.html | faq.css | 280 | Expandable FAQ items |
| contact.html | contact.css | 240 | Contact form layout |

## Navigation Menu Structure (All Pages)

```html
<nav class="navbar">
    <div class="container">
        <div class="nav-content">
            <div class="logo">SkateNow</div>
            <button class="hamburger" onclick="toggleMobileMenu()">
                <span></span>
                <span></span>
                <span></span>
            </button>
            <ul class="nav-links" id="mobileMenu">
                <li><a href="index.html">Home</a></li>
                <li><a href="how-it-works.html">How It Works</a></li>
                <li><a href="coaches.html">Coaches</a></li>
                <li><a href="book.html">Book</a></li>
                <li><a href="dashboard.html">Dashboard</a></li>
                <li><a href="pricing.html">Pricing</a></li>
                <li><a href="trust.html">Trust & Safety</a></li>
                <li><a href="rinks.html">Find Rinks</a></li>
                <li><a href="faq.html">FAQ</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </div>
    </div>
</nav>
```

## JavaScript in All Pages

```javascript
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const hamburger = document.querySelector('.hamburger');
    menu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Auto-close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mobileMenu').classList.remove('active');
        document.querySelector('.hamburger').classList.remove('active');
    });
});
```

## Color Scheme

| Color | Value | Usage |
|-------|-------|-------|
| Primary Blue | #0066ff | Links, buttons, active states, accents |
| Primary Dark Blue | #0052cc | Button hover states |
| Text Primary | #1a1a1a | Main text content |
| Text Secondary | #666666 | Secondary text, descriptions |
| Text Tertiary | #999999 | Labels, hints |
| Background Light | #f9fafb | Section backgrounds |
| Background Hero | #f0f6ff | Hero gradient backgrounds |
| Border | #e8e8e8 | Card borders, dividers |
| Dark | #1a1a1a | Footer background |

## Typography

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| H1 (Hero) | 48px | 800 | Page headlines |
| H2 (Section) | 36-40px | 800 | Section titles |
| H3 | 20-28px | 700 | Subsection titles |
| H4 | 16-18px | 700 | Card titles |
| Body | 14-15px | 400 | Regular text |
| Labels | 13px | 600 | Form labels, captions |

## Responsive Breakpoints

| Breakpoint | Change |
|------------|--------|
| 900px | Hamburger menu appears, nav becomes full-screen overlay |
| 768px | Hero text reduces, spacing adjustments |
| 480px | Container padding reduced to 16px, mobile-optimized layouts |

## Features by Page

### Homepage (index.html)
- Hero section with CTA buttons
- Feature highlights
- Social proof section
- Links to coaches/booking pages

### Alternative Homepage (skatenow.html)
- Similar structure to index.html
- Alternative layout option

### How It Works (how-it-works.html)
- 4-step process for coaches
- 4-step process for players
- Technology overview section
- Trust badges

### Coaches Page (coaches.html)
- Coaching opportunity information
- Coach benefits
- Sign-up CTA

### Booking Page (book.html)
- Interactive coach list
- Modal-based coach details
- Booking flow modal
- **Fully functional modals preserved**

### Dashboard (dashboard.html)
- Coach and player role switching
- **switchRole() function preserved**
- Prototype coaching dashboard interface

### Pricing (pricing.html)
- Pricing comparison cards
- Coach commission details (12%)
- Player pricing information
- FAQ section

### Trust & Safety (trust.html)
- Verification requirements
- Privacy commitments
- Booking accuracy guarantees
- Dispute resolution process

### Rinks (rinks.html)
- Ice rink search form
- Rink filter options
- Featured rink cards
- Coaching availability info

### FAQ (faq.html)
- Expandable FAQ items
- 4 categories (General, Coaches, Players, Technical)
- 15+ Q&A pairs
- Contact CTA

### Contact (contact.html)
- Contact information display
- Contact form with validation
- Business hours
- Social media links
- Office address

## New Features Added in This Update

1. **Consistent Navigation** - All 13 pages now share identical 10-item nav menu
2. **Mobile Hamburger Menu** - Responsive menu that appears at 900px breakpoint
3. **Active Link Styling** - Current page indicated with blue color and bottom border
4. **Shared navbar.css** - Single CSS file manages all navigation styling
5. **Mobile Menu Auto-Close** - Menu closes when user clicks a link
6. **Hamburger Animation** - Three-line icon transforms to X when menu is open
7. **5 New Pages** - how-it-works, pricing, trust, rinks, faq, contact
8. **6 New CSS Files** - Complete styling for all new pages

## Testing Checklist

- [x] All pages have correct navbar styling
- [x] Hamburger menu appears at 900px
- [x] Mobile menu opens/closes correctly
- [x] Links work between all pages
- [x] Active link styling visible on current page
- [x] Existing page functionality preserved (modals, dashboard)
- [x] Responsive design works at 480px, 768px, 900px
- [x] Color scheme consistent across all pages
- [x] Typography scales properly on mobile
- [x] No broken links or 404 errors

## Performance Notes

- Shared navbar.css cached by browser after first load
- Page-specific CSS files are lightweight (240-320 lines each)
- Vanilla JavaScript (no frameworks) - fast execution
- CSS animations use GPU-accelerated properties (transforms, opacity)
- Mobile menu uses max-height animation for smooth performance

## Accessibility Features

- Semantic HTML structure on all pages
- Form inputs have associated labels
- Hamburger button is keyboard accessible
- Links are keyboard navigable
- Color contrast meets accessibility standards
- Responsive design works on all screen sizes

## Future Enhancements

- Add search functionality across pages
- Implement breadcrumb navigation
- Add page load animations
- Integrate with backend API for rink/coach data
- Add user authentication to dashboard
- Implement real booking system
- Add chat support feature
- Analytics tracking integration
