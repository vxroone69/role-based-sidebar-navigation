# 🧪 Testing Guide: How to Test Your Application

## Quick Start: Run the Application

```bash
# Navigate to project folder
cd /Users/varunmalavan69/Desktop/axa/axa

# Install dependencies (if not done)
npm install

# Start development server
npm run dev
```

Then open: **http://localhost:3000**

---

## Testing Role-Based Access Control

### **Test Scenario 1: Admin User**

**Step 1:** Edit `app/lib/mockRole.ts`
```typescript
export function getUserRole(): userRole {
    return "admin";  // ← Change to this
}
```

**Step 2:** Refresh browser (http://localhost:3000)

**Expected behavior:**
- ✅ Home page loads
- ✅ Click Dashboard → Shows dashboard content
- ✅ Sidebar shows: Dashboard, Onboarding, Validation, Templates, User Management
- ✅ Click Validation → Shows validation table
- ✅ Click Templates → Shows page (if built)
- ✅ Click User Management → Shows page (if built)
- ✅ Header shows "Admin" in top right

---

### **Test Scenario 2: Validator User**

**Step 1:** Change role to "validator"
```typescript
export function getUserRole(): userRole {
    return "validator";  // ← Change to this
}
```

**Step 2:** Refresh browser

**Expected behavior:**
- ✅ Home page loads
- ✅ Sidebar shows: Dashboard, Onboarding, Validation (no Templates, no User Management)
- ✅ Click Validation → Shows validation table
- ✅ Try to directly access `/templates` → Shows AccessDenied page
- ✅ Header shows "Validator"

---

### **Test Scenario 3: Viewer User**

**Step 1:** Change role to "viewer"
```typescript
export function getUserRole(): userRole {
    return "viewer";  // ← Change to this
}
```

**Step 2:** Refresh browser

**Expected behavior:**
- ✅ Home page loads
- ✅ Sidebar shows: Dashboard, Onboarding (no Validation, no Templates, no User Management)
- ✅ Click Dashboard → Shows dashboard
- ✅ Try to access `/validation` → Shows AccessDenied page
- ✅ Header shows "Viewer"

---

## Testing Direct URL Access

### **What to test:**
Even if menu doesn't show an item, user might type URL directly.

**Test steps:**

1. **Set role to "viewer"**
```typescript
return "viewer";
```

2. **Try to visit `/validation`:**
   - Type in browser: `http://localhost:3000/validation`
   - Press Enter
   - **Expected:** 403 Access Denied page

3. **Try to visit `/dashboard`:**
   - Type in browser: `http://localhost:3000/dashboard`
   - **Expected:** Dashboard page loads (viewer has access)

---

## Checking the Console for Errors

### **Open Developer Tools**
- Press: `Cmd + Option + I` (Mac)
- Or: `F12` (Windows/Linux)

### **What to look for:**

```javascript
// ✅ GOOD - No errors, just these messages
Ready in 850ms
```

```javascript
// ❌ BAD - Red errors
Uncaught Error: useRole must be used within a RoleProvider
```

**If you see the error:**
- Check that `app/layout.tsx` has `<RoleProvider>`
- Check `app/context/RoleContext.tsx` exists

---

## Testing the Header Component

### **Expected behavior:**

When role changes, header should update:

| Role | Header Shows |
|------|-------------|
| admin | "Role: Admin" |
| validator | "Role: Validator" |
| viewer | "Role: Viewer" |

### **Test:**
1. Change role in `mockRole.ts`
2. Refresh page
3. Look at top right - should show correct role

---

## Testing the Sidebar Component

### **Expected behavior:**

Menu items shown based on role:

```
Admin can see:
- Dashboard
- Onboarding
- Validation
- Templates
- User Management

Validator can see:
- Dashboard
- Onboarding
- Validation

Viewer can see:
- Dashboard
- Onboarding
```

### **Test:**
1. Set role to each type
2. Refresh page
3. Count menu items in sidebar
4. Verify they match above

### **Troubleshooting:**

If menu items are wrong, check `app/lib/menuConfig.ts`:

```typescript
const menuItems: MenuItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    allowedRoles: ["admin", "validator", "viewer"],  // ← All can see
  },
  {
    label: "Validation",
    href: "/validation",
    allowedRoles: ["admin", "validator"],  // ← Only admin & validator
  },
  // ... etc
];
```

---

## Testing the Dashboard Page

### **Expected behavior:**

All roles should see the dashboard with:
- Title: "Dashboard"
- Subtitle: "Welcome back! Here's your overview."
- 3 stat cards (Total Records, Pending Review, Completed)
- Recent Activity section

### **Test:**
```typescript
// Set role
return "viewer";

// Visit /dashboard
// Should show all content
```

---

## Testing the Validation Page

### **Expected behavior:**

Only admin and validator should see:
- Title: "Validation"
- Table with tasks
- Status badges (yellow for pending, blue for in-progress)
- Priority badges (red for high, orange for medium)
- Stats at bottom

**Admin:** ✅ Can see
**Validator:** ✅ Can see
**Viewer:** ❌ Shows 403 Access Denied

### **Test:**

```typescript
// Test 1: Admin
return "admin";
// Visit /validation → ✅ Should see table

// Test 2: Validator
return "validator";
// Visit /validation → ✅ Should see table

// Test 3: Viewer
return "viewer";
// Visit /validation → ❌ Should see AccessDenied
```

---

## Checking Network Requests

### **Open Network Tab:**
1. Press `Cmd + Option + I`
2. Click **Network** tab
3. Refresh page

### **What to look for:**

- All requests should show status **200** (success)
- No 404 (not found) errors
- No red failed requests

---

## Testing Responsiveness

### **Test on mobile size:**

1. Press `Cmd + Option + I`
2. Click the device toggle (top left of DevTools)
3. Select mobile phone size
4. Refresh page

**Expected:**
- Layout should stack vertically
- Menu should be readable
- Text should not be too small

---

## Common Issues & Solutions

### **Issue: "useRole must be used within RoleProvider"**

**Cause:** Component using `useRole()` hook but RoleProvider not in layout

**Solution:** Add to `app/layout.tsx`:
```tsx
<RoleProvider>
  {children}
</RoleProvider>
```

---

### **Issue: Menu items not showing correctly**

**Cause:** Role not in allowedRoles array

**Solution:** Check `menuConfig.ts`:
```typescript
const menuItems: MenuItem[] = [
  {
    label: "Validation",
    href: "/validation",
    allowedRoles: ["admin", "validator"],  // Check this
  },
];
```

---

### **Issue: Can access page you shouldn't**

**Cause:** ProtectedRoute wrapper not used

**Solution:** Wrap page content:
```tsx
<ProtectedRoute allowedRoles={["admin"]}>
  {/* Content here */}
</ProtectedRoute>
```

---

### **Issue: Styling looks wrong**

**Cause:** Tailwind CSS not loaded

**Solution:** 
1. Check `app/globals.css` exists
2. Check `tailwind.config.ts` configured correctly
3. Stop dev server (`Ctrl + C`)
4. Run `npm install`
5. Run `npm run dev` again

---

### **Issue: Page doesn't update after code change**

**Cause:** Browser cache or dev server issue

**Solution:**
1. Stop dev server (`Ctrl + C`)
2. Run `npm run dev` again
3. Hard refresh browser (`Cmd + Shift + R`)

---

## Automated Testing (For Later)

When you're ready for automated tests:

```bash
# Install testing library
npm install --save-dev @testing-library/react @testing-library/jest-dom

# Example test
test('ProtectedRoute blocks unauthorized users', () => {
  render(
    <RoleProvider>
      <ProtectedRoute allowedRoles={["admin"]}>
        <div>Secret</div>
      </ProtectedRoute>
    </RoleProvider>
  );
  
  // Should show AccessDenied
  expect(screen.getByText('Access Denied')).toBeInTheDocument();
});
```

---

## Testing Checklist

Before calling a feature "done":

- [ ] Role can access allowed pages
- [ ] Role cannot access restricted pages
- [ ] Menu shows correct items
- [ ] Header shows correct role
- [ ] All styling looks good
- [ ] No console errors
- [ ] Works on mobile size
- [ ] Direct URL access is blocked for unauthorized users

---

## What to Test Next

After building new features, always test:

1. **Permission tests** - Can correct roles access it?
2. **UI tests** - Does it look right?
3. **Error tests** - What if data is missing?
4. **Mobile tests** - Works on small screens?

---

## Tips for Efficient Testing

**Use this workflow:**

1. Change one thing in code
2. Refresh browser (Cmd + R)
3. Test expected behavior
4. Check console for errors
5. If something broke, undo and try differently

**Test as you build** - Don't wait until the end!

