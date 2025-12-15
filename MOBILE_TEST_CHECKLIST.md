# Mobile Responsive Test Checklist

## Setup
- [ ] Open browser Developer Tools (F12 or Right-click → Inspect)
- [ ] Toggle Device Toolbar (Ctrl+Shift+M / Cmd+Shift+M)
- [ ] Test in both portrait and landscape orientations

---

## Screen Sizes to Test

### 📱 Small Phone - 320px width
- [ ] All text is readable (not too small)
- [ ] No horizontal scrolling on main content
- [ ] Buttons are full width and easily tappable
- [ ] Input fields show numeric keyboard
- [ ] App title doesn't overflow

### 📱 Medium Phone - 375px width (iPhone SE)
- [ ] Layout looks balanced
- [ ] Payment cards display properly
- [ ] No text truncation
- [ ] Touch targets feel comfortable

### 📱 Large Phone - 414px width (iPhone Pro Max)
- [ ] Typography scales nicely
- [ ] Spacing feels appropriate
- [ ] All interactive elements accessible

### 📱 Tablet - 768px width
- [ ] Two-column grid switches to single column
- [ ] Table view visible (not cards)
- [ ] Adequate spacing between sections

### 💻 Desktop - 1024px+ width
- [ ] Two-column layout displays
- [ ] Maximum width constraint working (1200px)
- [ ] Hover effects work properly

---

## Component-Specific Tests

### Landing Page (Before Loan Created)
- [ ] **Principal input field**
  - Min height: 44px ✓
  - Shows decimal keyboard on mobile
  - Easy to tap

- [ ] **Interest input field**
  - Min height: 44px ✓
  - Shows decimal keyboard on mobile
  - Step value allows decimals (0.01)

- [ ] **Calculate Loan button**
  - Min height: 44px ✓
  - Full width on mobile
  - Text is readable

- [ ] **Clear Fields button**
  - Min height: 44px ✓
  - Full width on mobile
  - Below Calculate button with proper spacing

### Active Loan View

#### Payment Section
- [ ] **Payment input field**
  - Min height: 44px ✓
  - Shows decimal keyboard
  - No zoom on focus (iOS)

- [ ] **Make Payment button**
  - Min height: 44px ✓
  - Full width on mobile
  - Easily distinguishable from Reset button

- [ ] **Reset Loan button**
  - Min height: 44px ✓
  - Full width on mobile
  - Visually different from primary button (red color)

#### Loan Breakdown Section
- [ ] **Breakdown items**
  - Labels readable on small screens
  - Values properly formatted
  - Good contrast
  - On 480px: stacked vertically with center alignment

#### Payment History

**Desktop/Tablet (≥768px):**
- [ ] Table view visible
- [ ] Card view hidden
- [ ] Table scrollable horizontally if needed
- [ ] All columns readable

**Mobile (<768px):**
- [ ] Table view hidden
- [ ] Card view visible
- [ ] Cards stack vertically with proper spacing
- [ ] Each card has:
  - Clear payment number badge
  - All 4 data rows visible
  - Color-coded values (green/red/blue)
  - Proper touch feedback (slight scale on press)

---

## Typography Tests

### Fluid Scaling (resize browser slowly)
- [ ] **App Title**: Scales smoothly from 2rem to 5rem
- [ ] **App Subtitle**: Scales smoothly from 0.875rem to 1.125rem
- [ ] **Section Titles**: Scale from 1.125rem to 1.5rem
- [ ] **Button Text**: Scales from 0.875rem to 1rem
- [ ] **Input Labels**: Scale from 0.8rem to 0.9rem
- [ ] **Breakdown Values**: Scale from 1rem to 1.1rem
- [ ] No sudden jumps in text size

---

## Touch Target Tests

### Minimum Size Check (44px × 44px)
Use browser inspect element to verify heights:

**Inputs:**
- [ ] Principal input: ≥44px on mobile
- [ ] Interest input: ≥44px on mobile
- [ ] Payment input: ≥44px on mobile

**Buttons:**
- [ ] Calculate Loan button: ≥44px
- [ ] Clear Fields button: ≥44px
- [ ] Make Payment button: ≥44px
- [ ] Reset Loan button: ≥44px

**Cards (Mobile):**
- [ ] Each payment card is easily tappable
- [ ] Adequate spacing between cards (1rem)
- [ ] No accidental taps on adjacent cards

---

## Keyboard & Input Tests

### Mobile Keyboard Behavior
- [ ] **Numeric keyboard appears** for all money inputs
- [ ] **No page zoom** on input focus (iOS Safari)
  - This is prevented by font-size: 1.125rem (18px minimum)
- [ ] **Input accepts decimals** (9.5, 1234.56, etc.)
- [ ] **Placeholder text visible** and readable

---

## Spacing & Layout Tests

### Padding & Margins
- [ ] **320px**: Reduced padding (0.5rem wrapper)
- [ ] **480px**: Minimal but comfortable spacing
- [ ] **768px**: Standard spacing returns
- [ ] **1024px+**: Full desktop spacing

### Grid Behavior
- [ ] **<768px**: Single column layout
- [ ] **≥768px**: Two column layout (Payment + Breakdown)
- [ ] No overlapping elements at any size

---

## Visual Polish Tests

### Hover Effects (Desktop Only)
- [ ] Sections lift slightly on hover
- [ ] Buttons have hover effects
- [ ] Table rows highlight on hover
- [ ] **On touch devices**: Hover effects disabled

### Animations & Transitions
- [ ] Warning message slides in smoothly
- [ ] Button press feedback visible
- [ ] Card touch feedback (scale down slightly)
- [ ] Smooth transitions when resizing

### Colors & Contrast
- [ ] All text readable against backgrounds
- [ ] Button text has good contrast
- [ ] Principal (green), Interest (red), Balance (blue) clearly distinguishable

---

## Edge Cases

### Very Small Screens (320px)
- [ ] Nothing breaks or overflows
- [ ] All features still accessible
- [ ] Minimum usability maintained

### Very Long Numbers
- [ ] Large loan amounts don't break layout
- [ ] Currency values format correctly
- [ ] Payment history handles big numbers

### No Data States
- [ ] "No payments made yet" displays properly
- [ ] Empty state is centered and readable

---

## Cross-Browser Tests (if possible)

- [ ] **Chrome/Edge**: Everything works
- [ ] **Firefox**: Everything works
- [ ] **Safari (iOS)**:
  - Numeric keyboard works
  - No zoom on input focus
  - Touch targets feel right
- [ ] **Samsung Internet**: Everything works

---

## Performance

- [ ] **Page loads quickly** on mobile network
- [ ] **Smooth scrolling** through payment history
- [ ] **No lag** when typing in inputs
- [ ] **Animations smooth** (60fps)

---

## Final Checks

- [ ] Test actual device if available (not just emulator)
- [ ] Try with one hand / thumb navigation
- [ ] Verify landscape mode works
- [ ] Check if touch targets feel natural
- [ ] Confirm all features accessible on mobile

---

## Issues Found

Track any issues you find here:

| Screen Size | Component | Issue | Priority |
|-------------|-----------|-------|----------|
| Example: 320px | Button | Text slightly cut off | Medium |
|             |           |       |          |
|             |           |       |          |

---

## Test Results Summary

**Date Tested**: _________________

**Total Tests**: _____
**Passed**: _____
**Failed**: _____

**Overall Status**: ⬜ Pass / ⬜ Needs Work / ⬜ Fail

**Notes**:
