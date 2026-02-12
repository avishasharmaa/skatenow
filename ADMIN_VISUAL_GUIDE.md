# Admin System - Quick Visual Guide

## 🎯 Entry Point: Admin Link in Navbar

Every page has an **Admin** link at the far right of the navbar:
- **Desktop:** Small, subtle, opacity 0.6
- **Mobile:** In dropdown menu
- **Not Logged In:** Text = "Admin"
- **Logged In:** Text = "Admin | Logout" (red color)

Clicking opens login.html

---

## 📄 Login Page (login.html)

```
┌─────────────────────────────────────┐
│      SkateNow Admin                 │
│      Demo Login (No Backend)        │
├─────────────────────────────────────┤
│                                     │
│ Select Your Role                    │
│ ○ Admin (selected)                  │
│ ○ Coach                             │
│ ○ User                              │
│                                     │
│ Email Address                       │
│ [____________________________]       │
│ Demo Credentials:                   │
│ • Admin: admin@skatenow.com         │
│ • Coach: coach@skatenow.com         │
│ • User: user@skatenow.com           │
│                                     │
│ Password                            │
│ [____________________________]       │
│ Any password works (demo mode)      │
│                                     │
│ [Login Button - RED/PURPLE GRADIENT]│
│                                     │
│ This is a frontend prototype...     │
│ ← Back to Home                      │
└─────────────────────────────────────┘
```

---

## 🔑 Three Login Flows

### Flow A: Admin Login
```
Login → Admin role + admin@skatenow.com
  ↓
localStorage: {
  skatenow_role: 'admin',
  skatenow_email: 'admin@skatenow.com',
  skatenow_logged_in: 'true',
  skatenow_session_id: 'session_XXX',
  skatenow_login_time: '2026-02-12T...'
}
  ↓
Redirect to admin.html
  ↓
Navbar updates: "Admin | Logout"
```

### Flow B: Coach Login
```
Login → Coach role + coach@skatenow.com
  ↓
localStorage: { skatenow_role: 'coach', ... }
  ↓
Redirect to index.html
  ↓
Navbar updates: "Coach | Logout"
```

### Flow C: User Login
```
Login → User role + user@skatenow.com
  ↓
localStorage: { skatenow_role: 'user', ... }
  ↓
Redirect to index.html
  ↓
Navbar updates: "User | Logout"
```

---

## 🛡️ Admin Dashboard (admin.html)

Only accessible when `role === 'admin'`

```
┌─────────────────────────────────────────────────────┐
│ Admin Dashboard - System management and oversight   │
│                          admin@skatenow.com  Logout │
├─────────────────────────────────────────────────────┤
│                                                     │
│ ┌──────────────────┐  ┌──────────────────────────┐│
│ │ System Status    │  │ Rink Data Monitor    ⚠  ││
│ │ ● Healthy       │  │ • Maple Leaf Arena   ✓  ││
│ │ • 24 Coaches    │  │ • Downtown Ice Palace ✗ ││
│ │ • 156 Users     │  │ • North Stars Rink   ✓  ││
│ │ • 12 Rinks      │  │ [View Full Status]      ││
│ │ • Last: 2 min   │  └──────────────────────────┘│
│ └──────────────────┘                             │
│                                                     │
│ ┌──────────────────────────────────────────────────┐
│ │ Manage Coaches                      [+ Add Coach]│
│ ├──────────────────────────────────────────────────┤
│ │ Name         | Email         | Status | Actions  │
│ ├──────────────────────────────────────────────────┤
│ │ Alex Johnson │ alex@...      | Active │ Edit Del │
│ │ Maria Rod.   │ maria@...     | Active │ Edit Del │
│ │ James Chen   │ james@...     | Pending│ App Rej │
│ │ Sarah Will.  │ sarah@...     | Active │ Edit Del │
│ └──────────────────────────────────────────────────┘
│                                                     │
│ ┌──────────────────────────────────────────────────┐
│ │ Bookings Oversight                 Next 7 days  │
│ ├──────────────────────────────────────────────────┤
│ │ Beginner Hockey - Alex Johnson    ✓ 8/10 spots  │
│ │ Advanced Techniques - Maria Rodriguez ✓ 12/12   │
│ │ Speed & Agility - Sarah Williams  ⧗ 3/10       │
│ │ Youth Dev - James Chen (Pending)  ⧗ 5/8        │
│ └──────────────────────────────────────────────────┘
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 🚫 Access Denied Page

When non-admin tries to access admin.html:

```
┌─────────────────────────────────┐
│           🔒                    │
│    Access Denied                │
│                                 │
│ This page is only accessible    │
│ to administrators.              │
│                                 │
│ You are logged in as a coach,   │
│ but this page requires admin    │
│ access.                         │
│                                 │
│ [Back to Home Button]           │
│ [Logout Button]                 │
└─────────────────────────────────┘
```

---

## 📱 Mobile Responsive Behavior

### Navigation (Hamburger Menu):
```
Desktop:
┌───────────────────────────────────────────────────────┐
│ SkateNow | Home | How It Works | ... | Admin (subtle) │
└───────────────────────────────────────────────────────┘

Mobile:
┌──────────────────────────────────┐
│ SkateNow              [☰]        │
├──────────────────────────────────┤
│ Home                             │
│ How It Works                     │
│ Coaches                          │
│ Book                             │
│ Dashboard                        │
│ Pricing                          │
│ Trust & Safety                   │
│ Find Rinks                       │
│ FAQ                              │
│ Contact                          │
│ Admin                            │  ← In dropdown
└──────────────────────────────────┘
```

### Admin Dashboard Tables:
```
Desktop:
┌──────────────────────────────────────────────────────┐
│ Name  | Email      | Status | Actions               │
├──────────────────────────────────────────────────────┤
│ Alex  | alex@...   | Active | [Edit] [Disable]     │
│ Maria | maria@...  | Active | [Edit] [Disable]     │
└──────────────────────────────────────────────────────┘

Mobile (Cards):
┌─────────────────────────┐
│ Name: Alex              │
│ Email: alex@...         │
│ Status: Active          │
│ [Edit] [Disable]        │
└─────────────────────────┘
┌─────────────────────────┐
│ Name: Maria             │
│ Email: maria@...        │
│ Status: Active          │
│ [Edit] [Disable]        │
└─────────────────────────┘
```

---

## 🧪 Test Scenarios at a Glance

| Scenario | Steps | Expected Result |
|----------|-------|-----------------|
| **Admin Access** | Login as admin | Dashboard loads, "Admin \| Logout" shown |
| **Coach Access** | Login as coach | Redirected to home, "Coach \| Logout" shown |
| **User Access** | Login as user | Redirected to home, "User \| Logout" shown |
| **Non-Admin to /admin** | Try to access admin.html when not admin | Access Denied page |
| **Logout** | Click logout link | Redirected to home, navbar reset |
| **Refresh** | Login, then F5 | Auth persists (localStorage) |
| **Wrong Email** | Coach role + wrong@email.com | Alert: "Use coach@skatenow.com" |
| **Mobile** | View on mobile | All responsive, touch-friendly |
| **Button Click** | Click table buttons | Demo alerts show |

---

## 🎨 Color Reference

```
Primary (Purple):     #7c3aed   ███
Accent (Red):         #dc2626   ███
Dark Background:      #0f172a   ███
Base Background:      #111827   ███
Text Primary:         #ffffff   ███ (white)
Text Muted:           #9ca3af   ███ (gray)
Border:               #374151   ███
Success (Green):      #10b981   ███
Warning (Amber):      #f59e0b   ███
Error (Red):          #ef4444   ███
```

### Gradient Button:
```
linear-gradient(135deg, #7c3aed 0%, #dc2626 100%)
   Purple ──────────→ Red
```

---

## 📊 Admin Dashboard Button Actions (Demo)

| Button | Alert Message |
|--------|---------------|
| Edit Coach | "[Demo] Edit coach functionality would open a form here." |
| Disable Coach | "[Demo] Coach disabled. In production, this would update the database." |
| Approve Coach | "[Demo] Coach approved. They can now create sessions." |
| Reject Coach | "[Demo] Coach application rejected." |
| View Full Status | "[Demo] View full rink status functionality" |
| + Add Coach | "[Demo] Add coach form would appear" |

All buttons are clickable but show demo alerts (no actual backend operations).

---

## 🔄 Data Flow Diagram

```
Page Load
  ↓
script.js initAuthUI()
  ↓
getAuthState() checks localStorage
  ↓
  ├─ Not logged in → Show "Admin" link
  └─ Logged in → Show "[Role] | Logout" link
  ↓
User clicks Admin → login.html
  ↓
Fill form (role + email + password)
  ↓
Validate email matches role
  ↓
localStorage.setItem() stores auth
  ↓
Redirect based on role
  ├─ Admin → admin.html
  └─ Coach/User → index.html
  ↓
updateNavbarForRole() updates navbar
  ↓
Page displays role-specific content
  ↓
User clicks Logout
  ↓
logout() clears all auth keys
  ↓
updateNavbarForRole(null) reverts navbar
  ↓
Redirect to index.html
```

---

## 🔐 localStorage Keys Map

After successful admin login, localStorage contains:

```javascript
{
  "skatenow_logged_in": "true",
  "skatenow_role": "admin",
  "skatenow_email": "admin@skatenow.com",
  "skatenow_session_id": "session_1707763200000_a1b2c3d4e",
  "skatenow_login_time": "2026-02-12T14:30:00.000Z"
}
```

**View in browser:**
1. Open DevTools (F12)
2. Go to Application → Local Storage
3. Find "https://localhost:5500" (or your domain)
4. See all skatenow_* keys

---

## ✅ Pre-Flight Checklist

Before going to production:

- [ ] Test admin login with demo credentials
- [ ] Test coach and user logins
- [ ] Verify route protection (non-admin can't access admin.html)
- [ ] Test logout on all pages
- [ ] Test on mobile (tablet + phone sizes)
- [ ] Test session persistence (F5 refresh)
- [ ] Verify no console errors
- [ ] Check responsive design at 320px, 768px, 1200px
- [ ] Test form validation (wrong emails)
- [ ] Verify navbar updates correctly after login/logout
- [ ] Test all admin dashboard buttons (demo alerts)

---

**All files are ready. Refresh your browser and start testing!** 🚀
