# Project Context: Dashboard Application

## Overview
This is a **role-based dashboard application** built with **Next.js 14+ App Router** and **TypeScript**. It's designed for managing agricultural operations with different user permission levels.

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Routing**: File-based routing with route groups

## Architecture

### Route Groups
- `(auth)/` - Public authentication pages (login, signup)
- `(protected)/` - Protected pages requiring authentication (dashboard, settings, etc.)

### Key Concepts
1. **Server Components by default** - All components are Server Components unless marked with `"use client"`
2. **Client Components only when needed** - Only `Sidebar.tsx` uses `"use client"` for navigation state
3. **Props over Context** - Role is passed via props from layout, no global state needed
4. **Centralized configuration** - Menu items and role permissions defined in `lib/menuConfig.ts`

## User Roles & Permissions

### Admin (full access)
Can see all features:
- Dashboard, Onboarding, Polygon, Pipe Installation, Aeration, Crop Data, Validation, Templates, User Management, Settings

### Validator (limited access)
Cannot see:
- Templates, User Management, Settings

### Viewer (read-only)
Cannot see:
- Validation, Templates, User Management, Settings

## File Structure
```
app/
├─ (auth)/                    # Public routes
│  ├─ layout.tsx             # Centered auth layout
│  ├─ login/page.tsx
│  └─ signup/page.tsx
├─ (protected)/              # Protected routes
│  ├─ layout.tsx             # Sidebar + Header layout
│  ├─ dashboard/page.tsx
│  ├─ onboarding/page.tsx
│  └─ [other-features]/page.tsx
├─ components/
│  ├─ Header.tsx             # Shows app title + role
│  ├─ Sidebar.tsx            # Role-filtered navigation (CLIENT)
│  └─ AccessDenied.tsx       # Permission error message
└─ lib/
   ├─ mockRole.ts            # Mock user role (TODO: replace with backend)
   └─ menuConfig.ts          # Menu items + role permissions
```

## Current State

### ✅ Implemented
- Route structure with auth/protected layouts
- Role-based menu filtering (UI only)
- TypeScript types for roles and menu items
- Responsive sidebar with active link highlighting
- Header with role indicator

### 🚧 Mock/Temporary
- **Authentication**: Currently mocked in `lib/mockRole.ts`
  - Change `return "admin"` to test different roles
  - Backend team will replace with real auth
- **No API calls**: All data is static/mocked
- **No session management**: No cookies, tokens, or secure storage

### ❌ Not Implemented (Future Backend Work)
- User login/signup logic
- Session management
- API integration
- Database connections
- Actual role assignment from backend

## Key Files to Know

### `app/lib/mockRole.ts`
```typescript
// Single source of truth for current user role
// TODO: Replace with backend session/token logic
export function getMockUserRole(): UserRole {
  return "admin"; // Change to test: 'validator' | 'viewer'
}
```

### `app/lib/menuConfig.ts`
```typescript
// Defines all menu items and which roles can see them
export const menuItems: MenuItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    allowedRoles: ["admin", "validator", "viewer"],
  },
  // ...
];
```

### `app/(protected)/layout.tsx`
```typescript
// Gets role once, passes to Header and Sidebar
export default function ProtectedLayout({ children }) {
  const userRole = getMockUserRole(); // Will become async when backend is ready
  return (
    <>
      <Header role={userRole} />
      <Sidebar role={userRole} />
      <main>{children}</main>
    </>
  );
}
```

## Developer Guidelines

### When Adding New Features
1. **New protected page**: Create in `app/(protected)/feature-name/page.tsx`
2. **Add to menu**: Update `menuConfig.ts` with appropriate role permissions
3. **Need interactivity**: Add `"use client"` directive at top of file
4. **Need auth check**: Will be handled by middleware later (don't implement now)

### Styling Conventions
- Use **Tailwind utility classes** (no custom CSS files)
- Common patterns:
  - Containers: `className="max-w-7xl mx-auto px-4"`
  - Cards: `className="bg-white rounded-lg shadow p-6"`
  - Buttons: `className="bg-blue-600 text-white px-4 py-2 rounded"`

### TypeScript Patterns
- All components have explicit prop types
- Role is always `UserRole` type from `lib/mockRole.ts`
- Menu items are `MenuItem[]` type from `lib/menuConfig.ts`

## Common Tasks (Examples for Copilot)

**Add a new menu item:**
```typescript
// In lib/menuConfig.ts
{
  label: "Reports",
  href: "/reports",
  allowedRoles: ["admin", "validator"], // Viewer cannot see
}
```

**Create a new page:**
```typescript
// app/(protected)/reports/page.tsx
export default function ReportsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Reports</h1>
      <p className="text-gray-600">Reports content</p>
    </div>
  );
}
```

**Add client-side interactivity:**
```typescript
"use client";
import { useState } from "react";

export default function InteractivePage() {
  const [count, setCount] = useState(0);
  // ...
}
```

## What NOT to Do
- ❌ Don't implement authentication logic (backend team handles this)
- ❌ Don't create API routes yet (backend not ready)
- ❌ Don't use React Context for role (props are sufficient)
- ❌ Don't install state management libraries (not needed yet)
- ❌ Don't hardcode role checks in individual pages (use menu config)

## Migration Notes
- This is a rewrite of a React + Vite app
- We're keeping the same UI/features but using Next.js patterns
- Old code is reference only - don't copy patterns from it

## Questions?
- Architectural decisions: Ask tech lead
- Component patterns: Refer to existing `Sidebar.tsx` and `Header.tsx`
- Routing questions: Check Next.js App Router docs