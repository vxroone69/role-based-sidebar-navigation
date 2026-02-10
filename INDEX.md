# 📚 Learning & Building Index

Welcome! This is your complete guide to learning and building this role-based dashboard application.

---

## 🎯 What This Project Teaches You

This project covers:
- **TypeScript** - Type safety in JavaScript
- **React** - Building UI components
- **Next.js** - Full-stack web framework
- **Role-Based Access Control** - Security & authorization
- **React Context** - Managing global state
- **Tailwind CSS** - Utility-first styling
- **Component Composition** - Reusable code patterns

---

## 📖 Reading Order

### **Start Here** (15 minutes)
1. **[GETTING_STARTED.md](./GETTING_STARTED.md)** ← Begin here!
   - Overview of what you've built
   - How to test the app
   - Next steps roadmap

### **Foundations** (30 minutes each)
2. **[TYPESCRIPT_GUIDE.md](./TYPESCRIPT_GUIDE.md)**
   - TypeScript basics
   - Types, interfaces, generics
   - How types are used in your project

3. **[LEARNING_GUIDE.md](./LEARNING_GUIDE.md)**
   - AccessDenied component explained
   - RoleContext (sharing state)
   - ProtectedRoute (enforcing access)

### **Detailed Walkthrough** (30 minutes)
4. **[VALIDATION_PAGE_GUIDE.md](./VALIDATION_PAGE_GUIDE.md)**
   - Complete line-by-line breakdown
   - Advanced patterns (map, ternary, etc.)
   - Practice exercises

### **Testing & Validation** (20 minutes)
5. **[TESTING_GUIDE.md](./TESTING_GUIDE.md)**
   - How to run the application
   - Testing different user roles
   - Debugging tips

---

## 🗂️ File Structure

```
app/
├── lib/
│   ├── mockRole.ts              ← Define user roles & get current role
│   └── menuConfig.ts            ← Define menu items & filter by role
│
├── context/
│   └── RoleContext.tsx          ← Share role across entire app
│
├── components/
│   ├── Header.tsx               ← Show user's current role
│   ├── Sidebar.tsx              ← Navigation menu (filtered by role)
│   ├── ProtectedRoute.tsx       ← Enforce role-based access
│   └── AccessDenied.tsx         ← 403 error page
│
├── (protected)/                 ← All pages here require login
│   ├── layout.tsx               ← Common layout (header + sidebar)
│   ├── dashboard/
│   │   └── page.tsx             ← Dashboard (all roles)
│   ├── validation/
│   │   └── page.tsx             ← Validation (admin & validator)
│   ├── onboarding/
│   │   └── page.tsx             ← Onboarding (all roles)
│   └── templates/
│       └── page.tsx             ← Templates (admin only)
│
├── (auth)/                      ← Auth pages (to build later)
│   ├── sign-in/
│   └── sign-up/
│
├── layout.tsx                   ← Root layout (adds RoleProvider)
└── globals.css                  ← Global styles
```

---

## 🚀 Quick Start

```bash
# 1. Navigate to project
cd /Users/varunmalavan69/Desktop/axa/axa

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

---

## 💡 Key Concepts

### **1. User Roles** (`mockRole.ts`)
```typescript
type userRole = "admin" | "validator" | "viewer";
```
Defines three possible roles. Currently returns "admin" for everyone.

### **2. Menu Configuration** (`menuConfig.ts`)
```typescript
const menuItems: MenuItem[] = [
  { label: "Validation", href: "/validation", allowedRoles: ["admin", "validator"] },
  // ...
];
```
Defines which menu items are shown to which roles.

### **3. Role Context** (`context/RoleContext.tsx`)
```typescript
<RoleProvider>
  {children}  {/* All components inside can access role */}
</RoleProvider>
```
Provides user role to entire app without prop drilling.

### **4. Protected Routes** (`components/ProtectedRoute.tsx`)
```typescript
<ProtectedRoute allowedRoles={["admin"]}>
  <SecretContent />
</ProtectedRoute>
```
Shows content only if user has correct role, else shows AccessDenied.

---

## 🧪 Testing Different Roles

**Change the role in `app/lib/mockRole.ts`:**

```typescript
export function getUserRole(): userRole {
    return "admin";      // or "validator" or "viewer"
}
```

**Then test:**

| Role | Can See |
|------|---------|
| **admin** | Dashboard, Onboarding, Validation, Templates, User Management |
| **validator** | Dashboard, Onboarding, Validation |
| **viewer** | Dashboard, Onboarding |

**Try accessing `/validation` with each role:**
- Admin/Validator: ✅ See validation table
- Viewer: ❌ See 403 Access Denied

---

## 📝 Components Explained

### **Header** (`app/components/Header.tsx`)
Displays the current user's role in top right corner.

**Props:**
```typescript
interface HeaderProps {
  role: userRole;
}
```

### **Sidebar** (`app/components/Sidebar.tsx`)
Shows navigation menu filtered by user's role.

**Features:**
- Highlights current page
- Only shows allowed menu items
- Links to different sections

### **ProtectedRoute** (`app/components/ProtectedRoute.tsx`)
Enforces role-based access control.

**Usage:**
```tsx
<ProtectedRoute allowedRoles={["admin"]}>
  <AdminOnlyContent />
</ProtectedRoute>
```

### **AccessDenied** (`app/components/AccessDenied.tsx`)
Shows when user tries to access page they don't have permission for.

---

## 🎓 Learning Paths

### **Path 1: Understanding the Basics** (1-2 hours)
1. Read GETTING_STARTED.md
2. Read TYPESCRIPT_GUIDE.md
3. Run the app and test different roles
4. Read LEARNING_GUIDE.md

### **Path 2: Deep Dive** (2-3 hours)
1. Complete Path 1
2. Read VALIDATION_PAGE_GUIDE.md (line-by-line breakdown)
3. Do practice exercises
4. Try modifying existing code

### **Path 3: Building New Features** (3+ hours)
1. Complete Paths 1 & 2
2. Read TESTING_GUIDE.md
3. Build a new page (User Management)
4. Add new role or permissions

---

## 🛠️ Next Steps to Build

After understanding the current code:

### **Easy** (30 minutes)
- [ ] Create Templates page (admin only)
- [ ] Create User Management page (admin only)
- [ ] Add more menu items

### **Medium** (1-2 hours)
- [ ] Add form for creating new tasks
- [ ] Add edit/delete functionality
- [ ] Change hardcoded roles to database

### **Hard** (2-4 hours)
- [ ] Implement real authentication
- [ ] Add database integration
- [ ] Create user management system

---

## ❓ Common Questions

### **Q: How does the role get passed around?**
**A:** Via React Context (`RoleContext`). Wrapped in `<RoleProvider>`, any component can call `useRole()` hook.

### **Q: Why do we need ProtectedRoute?**
**A:** Without it, a clever user could type `/validation` directly and see the page. ProtectedRoute enforces access control.

### **Q: Can I change user role at runtime?**
**A:** Currently not, because `mockRole.ts` always returns the same role. To add this:
1. Move role to context state
2. Add `setRole` function
3. Create login form to set role

### **Q: Why TypeScript instead of JavaScript?**
**A:** Catches bugs early! If you pass wrong type, editor warns immediately instead of failing at runtime.

---

## 📚 External Resources

### **TypeScript**
- [Official TypeScript Handbook](https://www.typescriptlang.org/docs/)
- TypeScript basics: types, interfaces, generics

### **React**
- [Official React Docs](https://react.dev/)
- Components, hooks, context, JSX

### **Next.js**
- [Official Next.js Docs](https://nextjs.org/docs)
- App Router, Server/Client components, layouts

### **Tailwind CSS**
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- Utility classes, responsive design, customization

---

## 🎯 Your Learning Goals

### **By the end of this guide, you should:**

- [ ] Understand TypeScript types and interfaces
- [ ] Know how React Context works
- [ ] Be able to build role-based access control
- [ ] Understand component composition
- [ ] Know how to use Tailwind CSS
- [ ] Be able to read and understand the full codebase
- [ ] Be able to add new pages with correct permissions
- [ ] Be able to modify existing components

---

## 🚦 Progress Tracker

### **Foundations**
- [ ] Read GETTING_STARTED.md
- [ ] Read TYPESCRIPT_GUIDE.md
- [ ] Understand mockRole.ts
- [ ] Understand menuConfig.ts

### **Core Concepts**
- [ ] Understand RoleContext
- [ ] Understand ProtectedRoute
- [ ] Understand AccessDenied component
- [ ] Know how Header and Sidebar work

### **Hands-On**
- [ ] Run the application
- [ ] Test different user roles
- [ ] Change role and observe UI changes
- [ ] Try to access restricted page

### **Advanced**
- [ ] Understand Validation page line-by-line
- [ ] Do practice exercises
- [ ] Build a new page
- [ ] Modify existing components

---

## 💬 Questions to Ask Yourself

As you learn, ask:

1. **What does this component do?**
2. **What props does it receive?**
3. **How is role passed to this component?**
4. **What happens if I change the role?**
5. **Why do we need this component?**
6. **What would happen if I remove it?**
7. **How does this relate to role-based access?**
8. **Can I modify this to add a feature?**

---

## 🎉 You're Ready!

You have everything you need to:
- ✅ Understand the current application
- ✅ Learn professional coding patterns
- ✅ Build new features confidently
- ✅ Master React, TypeScript, and Next.js

**Start with [GETTING_STARTED.md](./GETTING_STARTED.md) and take it one step at a time!**

---

## 📞 Troubleshooting

### **App won't start**
```bash
npm run dev
# If error, try:
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### **TypeScript errors**
Check that you're using correct types in `app/lib/mockRole.ts`:
```typescript
export type userRole = "admin" | "validator" | "viewer";
// Only these three values allowed
```

### **Components not rendering**
Check browser console (Cmd + Option + I) for errors.
Common issue: Missing RoleProvider in layout.tsx

---

## Good luck! 🚀

