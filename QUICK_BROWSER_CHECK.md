# Quick Browser Checklist - What to Check

## ⚡ 5-Minute Test

### 1. Open Any Page & Check Console (F12)
```
✓ Press F12 → Console tab
✓ Look for red error text
✓ Should see: NO red errors
✓ If you see red → Screenshot it
```

### 2. Test Button Focus States
```
✓ Click any blue button with Tab key
✓ Should see: Blue ring around button
✓ Do this on 3 different pages
```

### 3. Test Form Focus States
```
✓ Go to contact.html or book.html
✓ Click email/text input with Tab
✓ Should see: Blue border + shadow
```

### 4. Mobile Menu (Shrink to 480px)
```
✓ Click hamburger menu (☰)
✓ Menu should open
✓ Click a nav link
✓ Menu should close
✓ Click hamburger again to verify
```

### 5. Rinks Page Search
```
✓ Go to rinks.html
✓ Select "New Brunswick" → see 5 rinks
✓ Type "Moncton" in city → see result
✓ Clear search → see all rinks again
✓ Click "Open in Maps" → Google Maps opens
```

### 6. Spacing Check
```
✓ Scroll through index.html
✓ Look for giant blank spaces → Should have NONE
✓ Sections should be evenly spaced
✓ No overlapping text
```

---

## ✅ Pass/Fail

| Check | Pass | Fail |
|-------|------|------|
| No console errors | ✓ | ✗ |
| Button focus visible | ✓ | ✗ |
| Form focus visible | ✓ | ✗ |
| Mobile menu works | ✓ | ✗ |
| Rinks filters work | ✓ | ✗ |
| No giant gaps | ✓ | ✗ |

**If all checks have ✓:** You're done! 🎉  
**If any check has ✗:** See troubleshooting below

---

## 🐛 Troubleshooting

### "I see red errors in console"
- Screenshot the error
- Check which page it's on
- Verify all CSS files are linked correctly

### "Button doesn't show focus state"
- Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)
- Clear browser cache
- Try a different browser

### "Mobile menu doesn't work"
- Check that navbar.css is loading
- Resize browser to less than 768px width
- Click the hamburger ☰ button

### "Rinks search isn't working"
- Check Console (F12) for errors
- Verify data/rinks.json exists
- Check Network tab shows rinks.json loads

### "Page looks weird/broken"
- Hard refresh (Ctrl+Shift+R)
- Open F12 → Elements tab
- Check CSS file is loading (Network tab)

---

## 📱 Test on Different Sizes

### Desktop (1200px+)
- [ ] 2-column session card grid
- [ ] Horizontal navigation menu

### Tablet (768px - 1199px)
- [ ] Single/dual column grids
- [ ] Menu still works

### Mobile (480px)
- [ ] Hamburger menu appears ☰
- [ ] Single column layout
- [ ] All text readable

---

## 🎯 What You're Looking For

✅ **Good:**
- Focus states are blue rings
- Menu opens/closes smoothly
- No red console errors
- Buttons are clearly clickable
- Forms are easy to use

❌ **Bad:**
- Red error messages
- Missing focus states
- Broken layouts
- Overlapping text
- Unresponsive buttons

---

## 🚀 Result

**All 6 checks pass?**  
✅ **READY FOR PRODUCTION**

**Any checks fail?**  
🐛 **Use troubleshooting section above**

---

**Estimated time:** 5 minutes  
**Difficulty:** Easy (just click things!)
