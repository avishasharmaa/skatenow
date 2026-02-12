# SkateNow Testing Checklist

## Browser Testing Guide
Use this checklist to verify all SkateNow pages are working correctly.

---

## 1. RINKS PAGE (rinks.html) - Find Ice Rinks
### Functionality Tests
- [ ] Page loads without console errors
- [ ] Province dropdown displays all 13 provinces/territories
- [ ] City search input accepts text
- [ ] "Show Results" button triggers filtering
- [ ] Real-time filtering works while typing
- [ ] Province filter works independently
- [ ] City filter works independently
- [ ] Combined province + city filter works correctly
- [ ] "No rinks found" message appears when no matches
- [ ] "No rinks found" message disappears when results are found

### Display Tests
- [ ] Rink cards display: Name, City, Province, Address
- [ ] "Open in Maps" button appears on each card
- [ ] "Open in Maps" links open Google Maps in new tab
- [ ] Cards have purple/blue color scheme
- [ ] Cards show hover effect (border color change, slight lift)
- [ ] Grid layout is responsive (3 columns → 2 → 1 as screen shrinks)

### Data Verification
- [ ] At least 5 rinks from New Brunswick appear
- [ ] Total of 12+ rinks in dataset
- [ ] All rinks have valid addresses
- [ ] All rinks have correct province codes

### Mobile Experience (< 768px)
- [ ] Search form stacks vertically
- [ ] Province and City inputs are full width
- [ ] "Show Results" button is full width
- [ ] Rink cards display in single column
- [ ] All text is readable (font sizes appropriate)

---

## 2. HOME PAGE (index.html) - New Sessions Section
### Sessions & Programs Section
- [ ] Section appears after hero, before "How It Works"
- [ ] Section title reads "Our Coaching Programs"
- [ ] Section subtitle is visible
- [ ] 6 session cards display in grid (2 columns on desktop)
- [ ] Cards show titles:
  - [ ] Power Skating
  - [ ] Shooting & Release
  - [ ] Edgework Clinic
  - [ ] Small Group Skills
  - [ ] Goalie Foundations
  - [ ] Team Skills Session
- [ ] Each card has a 1-line description
- [ ] "View Availability" button appears on each card
- [ ] Buttons link to book.html
- [ ] Cards have purple/blue theme (bg-light background, blue accents)
- [ ] Cards show hover effect (border highlight, subtle lift)
- [ ] Cards are responsive (2 cols → 1 col on mobile)

### Overall Page Tests
- [ ] Hero section still displays correctly
- [ ] "How It Works" section is intact
- [ ] "Trust & Safety" section is intact
- [ ] CTA section at bottom is intact
- [ ] Footer displays correctly

---

## 3. COLOR & DESIGN CONSISTENCY
### All Pages (index, how-it-works, pricing, trust, faq, contact, rinks)
- [ ] Navigation bar is consistent across all pages
- [ ] "Find Rinks" link appears in navigation
- [ ] Active nav link highlighting works
- [ ] Hero sections use purple/blue gradient (primary → secondary)
- [ ] Section backgrounds alternate: white, light purple, white
- [ ] All buttons use primary blue (#0066ff)
- [ ] Button hover states darken to #0052cc
- [ ] Card borders use consistent border color (#e8e8e8)
- [ ] Card hover effects are subtle (no giant shadows)
- [ ] Text colors consistent: dark gray for body, light gray for secondary

---

## 4. NAVIGATION TESTING
### All Pages
- [ ] Navigation bar sticky at top when scrolling
- [ ] Mobile hamburger menu opens/closes correctly
- [ ] Mobile menu links close menu when clicked
- [ ] "Find Rinks" link navigates to rinks.html
- [ ] All navigation links work and navigate to correct pages
- [ ] Active page link is highlighted
- [ ] Logo "SkateNow" links back to index.html

---

## 5. FORM & BUTTON ACCESSIBILITY
### Rinks Page Forms
- [ ] Province select has visible label
- [ ] City input has visible label
- [ ] Focus states visible on inputs (blue border + shadow)
- [ ] Focus states visible on buttons (box shadow)
- [ ] Tab navigation works through form elements
- [ ] Keyboard enter triggers search in inputs

### All Buttons
- [ ] All buttons have visible focus states
- [ ] Hover states are clearly visible
- [ ] Active/pressed states are clear
- [ ] No tiny buttons (minimum 44px height recommended)

---

## 6. RESPONSIVE DESIGN CHECKS
### Desktop (1200px+)
- [ ] Layout is full width with proper margins
- [ ] Grids display multi-column layouts
- [ ] All text is readable (no tiny fonts)

### Tablet (768px - 1199px)
- [ ] Layout adjusts properly
- [ ] Grids reduce to 2 columns
- [ ] Navigation shifts to hamburger if needed
- [ ] Images/placeholders scale appropriately

### Mobile (< 768px)
- [ ] Single column layout
- [ ] Hamburger menu displays and functions
- [ ] All text is readable (min 16px for inputs)
- [ ] Touch targets are large enough (44px minimum)
- [ ] No horizontal scrolling
- [ ] Form inputs are full width and easy to tap

---

## 7. CONSOLE & ERRORS
### Browser Developer Tools (F12)
- [ ] No JavaScript errors in Console
- [ ] No CSS warnings in Console
- [ ] No 404 errors for missing files
- [ ] No mixed content warnings
- [ ] Network tab shows all files loading successfully
- [ ] rinks.json loads successfully
- [ ] rinks.js loads and runs without errors

---

## 8. SPECIFIC FILE TESTS
### rinks.html & rinks.js
- [ ] rinks.js loads without 404 errors
- [ ] data/rinks.json is fetched successfully (check Network tab)
- [ ] Filtering works in real-time
- [ ] Province dropdown changes filter results
- [ ] City input live-filters results
- [ ] Google Maps URLs are properly encoded
- [ ] Maps button opens in new tab (target="_blank")

### index.html & index.css
- [ ] New sessions styles don't break existing styles
- [ ] Sessions section has purple/blue theme (--bg-light background)
- [ ] Session card borders are subtle (2px solid #e8e8e8)
- [ ] No overlapping text or layout issues
- [ ] Responsive grid works at all breakpoints

---

## 9. EDGE CASES & SPECIAL SCENARIOS
### Rinks Page
- [ ] Search with no results shows friendly message
- [ ] Empty province (All Provinces) shows all rinks
- [ ] City search is case-insensitive (typing "MONCTON", "moncton", "Moncton" all work)
- [ ] Partial city names work ("Mont" shows Moncton)
- [ ] Special characters in addresses display correctly
- [ ] Scrolling through large result lists is smooth

### Performance
- [ ] Page loads quickly (< 2 seconds)
- [ ] Filtering is instant (no lag)
- [ ] No memory leaks on repeated filtering
- [ ] Smooth scrolling on all pages

---

## 10. BROWSER COMPATIBILITY
### Test in Multiple Browsers
- [ ] Chrome/Chromium (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest) - if on Mac
- [ ] Edge (latest)

### Mobile Browsers
- [ ] Mobile Chrome
- [ ] Mobile Safari (iOS)
- [ ] Samsung Internet

---

## 11. FINAL QUALITY CHECKS
### Overall Polish
- [ ] No obvious design inconsistencies
- [ ] Spacing is consistent (20px, 24px, 40px padding standards)
- [ ] No huge blank sections or gaps
- [ ] Images/placeholders are appropriately sized
- [ ] Typography is clean and readable
- [ ] Color contrast is good (text readable on backgrounds)

### Content Accuracy
- [ ] All rink data is accurate
- [ ] Session descriptions are clear and concise
- [ ] No typos or grammar errors
- [ ] Links go to correct pages

---

## Quick Test Procedure (5 minutes)

1. Open rinks.html in browser
2. Search with province dropdown - verify filter works
3. Search with city input - verify filter works
4. Try no results scenario - verify message appears
5. Click "Open in Maps" - verify Google Maps opens
6. Go to index.html, scroll to Sessions section - verify display
7. Click "View Availability" on a session card - verify goes to book.html
8. Check mobile view (F12, toggle device toolbar) - verify responsive
9. Open F12 Console - verify no errors
10. Test navigation - verify all links work

---

## Known Data

### New Brunswick Rinks (5 minimum)
1. Moncton Coliseum - Moncton, NB
2. Saint John Arena - Saint John, NB
3. Fredericton Playgrounds - Fredericton, NB
4. Bathurst Civic Centre - Bathurst, NB
5. Campbellton Civic Centre - Campbellton, NB

### Other Provinces
- Halifax Memorial Arena - Halifax, NS
- Sydney Ice Rink - Sydney, NS
- Quebec City Ice Palace - Quebec City, QC
- Scotiabank Arena - Toronto, ON
- Edmonton Ice House - Edmonton, AB
- Scotiabank Saddledome - Calgary, AB
- Rogers Arena - Vancouver, BC

---

## Troubleshooting

### Issue: Rinks not loading
- Check browser Console for errors
- Verify data/rinks.json exists and is valid JSON
- Check Network tab - ensure rinks.json loads (200 status)
- Verify rinks.js is loaded correctly

### Issue: Filtering not working
- Check Console for JavaScript errors
- Verify form inputs have correct IDs (province, city)
- Verify rinks-grid div exists in HTML
- Check rinks.js fetch() is completing

### Issue: Maps buttons not working
- Check that URLs are properly formatted
- Verify rel="noopener noreferrer" is present
- Test by manually visiting a Maps URL
- Check that encodeURIComponent is working

### Issue: Styling looks wrong
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Check CSS variables are defined in :root
- Verify rinks.css and index.css are linked
- Clear browser cache if needed

---

## Sign-Off

Once all tests pass, SkateNow is ready for users! 🎉

**Date Tested:** _________________
**Tested By:** _________________
**Browsers Tested:** _________________
**Issues Found:** None [ ] / Some [ ] - Details: _________________
