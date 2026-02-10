# ⚡ Quick Reference Card

## TypeScript Cheat Sheet

```typescript
// ===== TYPES =====
type userRole = "admin" | "validator" | "viewer";
const role: userRole = "admin";  // ✅
const role: userRole = "guest";  // ❌ Error

// ===== INTERFACES =====
interface User {
  name: string;
  age: number;
  email?: string;  // Optional
}

// ===== ARRAYS =====
const items: string[] = ["a", "b"];
const numbers: number[] = [1, 2, 3];

// ===== FUNCTIONS =====
function add(a: number, b: number): number {
  return a + b;
}

const add = (a: number, b: number): number => a + b;

// ===== UNION TYPES =====
type ID = string | number;

// ===== GENERICS =====
Array<string>  // Array of strings
React.FC<Props>  // Functional component with Props type
```

---

## React Patterns

```typescript
// ===== FUNCTIONAL COMPONENT =====
export default function MyComponent() {
  return <div>Hello</div>;
}

// ===== WITH PROPS =====
interface Props {
  name: string;
}

export default function MyComponent({ name }: Props) {
  return <div>Hello {name}</div>;
}

// ===== WITH HOOKS =====
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState<number>(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}

// ===== CONTEXT =====
const MyContext = createContext(initialValue);

<MyContext.Provider value={data}>
  {children}
</MyContext.Provider>

const value = useContext(MyContext);
```

---

## Your Project Structure

```
🔐 Authorization & Roles
├── mockRole.ts          → Define roles, get current role
├── menuConfig.ts        → Filter menu by role
├── RoleContext.tsx      → Share role app-wide
└── ProtectedRoute.tsx   → Block unauthorized access

🎨 UI Components
├── Header.tsx           → Show current role
├── Sidebar.tsx          → Navigation (filtered)
└── AccessDenied.tsx     → 403 error page

📄 Pages
├── dashboard/           → All roles
├── validation/          → admin + validator
├── onboarding/          → All roles
├── templates/           → admin only
└── user-management/     → admin only
```

---

## Testing Checklist

```
Role    | See Menu Item         | Direct Access
--------|----------------------|---------------
admin   | All items            | All pages
validator | Dashboard, Validation | Dashboard, Validation
viewer  | Dashboard, Onboarding | Dashboard, Onboarding

Try accessing restricted page → Should see 403 Access Denied
```

---

## Common Code Patterns

### **Create a Protected Page**
```typescript
import ProtectedRoute from "../../components/ProtectedRoute";

export default function MyPage() {
  return (
    <ProtectedRoute allowedRoles={["admin", "validator"]}>
      <h1>Admin & Validator Only</h1>
    </ProtectedRoute>
  );
}
```

### **Access Current User Role**
```typescript
"use client";
import { useRole } from "@/app/context/RoleContext";

export default function MyComponent() {
  const role = useRole();
  return <p>Your role: {role}</p>;
}
```

### **Add Menu Item**
```typescript
// app/lib/menuConfig.ts
{
  label: "Reports",
  href: "/reports",
  allowedRoles: ["admin", "validator"],
}
```

### **Create a Table**
```typescript
const items = [...];

<table className="w-full">
  <thead>
    <tr><th>Name</th><th>Status</th></tr>
  </thead>
  <tbody>
    {items.map((item) => (
      <tr key={item.id}>
        <td>{item.name}</td>
        <td>{item.status}</td>
      </tr>
    ))}
  </tbody>
</table>
```

### **Conditional Styling**
```typescript
className={`px-4 py-2 ${
  isActive ? "bg-blue-500" : "bg-gray-400"
}`}
```

---

## Tailwind CSS Essentials

```
Colors:    bg-blue-500, text-gray-600, border-red-300
Size:      text-xl, text-2xl, text-3xl, text-4xl
Spacing:   p-4 (padding), m-4 (margin), gap-4 (gap)
           px-6 (horizontal), py-3 (vertical)
           mt-4 (margin-top), mb-2 (margin-bottom)
Layout:    flex, grid, grid-cols-3
Display:   block, inline, hidden
Borders:   border, border-b, rounded, rounded-lg
Font:      font-bold, font-semibold, font-medium
Effects:   shadow, hover:, transition
States:    hover:bg-blue-600, disabled:opacity-50
```

---

## File Locations Quick Lookup

| What | Where |
|-----|-------|
| Current user role | `app/lib/mockRole.ts` |
| Menu items | `app/lib/menuConfig.ts` |
| Share role globally | `app/context/RoleContext.tsx` |
| Enforce access | `app/components/ProtectedRoute.tsx` |
| Error page | `app/components/AccessDenied.tsx` |
| Top navigation | `app/components/Header.tsx` |
| Side menu | `app/components/Sidebar.tsx` |
| Dashboard | `app/(protected)/dashboard/page.tsx` |
| Validation | `app/(protected)/validation/page.tsx` |

---

## Terminal Commands

```bash
# Start development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check TypeScript errors
npm run type-check

# Format code
npm run format

# Run linter
npm run lint
```

---

## Debugging Tips

```typescript
// 📍 Log values
console.log("Role:", role);

// 📍 Check if value exists
console.log("isAuthorized:", allowedRoles.includes(role));

// 📍 Inspect object
console.log("User:", user);

// 📍 Conditional log
if (role === "admin") {
  console.log("Admin detected!");
}
```

**Open browser DevTools:** Cmd + Option + I (Mac) or F12

---

## String Methods You'll Use

```typescript
"admin".charAt(0)              // "a" (first char)
"pending".slice(1)             // "ending" (from index 1)
"admin".toUpperCase()          // "ADMIN"
"ADMIN".toLowerCase()          // "admin"
"hello world".includes("hello") // true
"role".charAt(0).toUpperCase() + "role".slice(1)
// → "Role" (capitalize first letter)
```

---

## Array Methods You'll Use

```typescript
array.map((item) => ...)         // Transform each
array.filter((item) => ...)      // Keep matching
array.includes(item)             // Check if contains
array.find((item) => ...)        // Get first match
array.length                     // Number of items
[...array, newItem]              // Add item
```

---

## Operators Cheat Sheet

```typescript
===                 // Strictly equal
!==                 // Strictly not equal
? :                 // If ? then : else
&&                  // AND (both true)
||                  // OR (at least one true)
!                   // NOT (opposite)
${variable}         // Insert in template literal
```

---

## Common Errors & Fixes

| Error | Fix |
|-------|-----|
| `useRole must be used within RoleProvider` | Wrap app in `<RoleProvider>` |
| `Property 'X' does not exist` | Check interface definition |
| `Type 'string' is not assignable to type 'number'` | Use correct type |
| `Cannot find name 'X'` | Import or define the variable |
| `JSX element is missing closing tag` | Add `/>` or `</Component>` |
| `Property does not exist on type '{}'` | Type the props: `{ role }: Props` |

---

## Visual Cheat Sheet

```
User visits /validation
         ↓
   Is role allowed?
      /      \
    YES      NO
     ↓        ↓
  Show    Show 403
 Table   Access Denied
```

```
Component Tree:
<html>
  <RoleProvider>           ← Makes role available
    <Header />             ← Shows role
    <Sidebar />            ← Filtered menu
    <ProtectedRoute>       ← Checks role
      <PageContent />      ← Protected page
    </ProtectedRoute>
  </RoleProvider>
</html>
```

---

## What Each Role Sees

```
┌─────────┬──────────────────────────────────────┐
│  ADMIN  │ Dashboard, Onboarding, Validation,   │
│         │ Templates, User Management           │
├─────────┼──────────────────────────────────────┤
│VALIDATOR│ Dashboard, Onboarding, Validation    │
├─────────┼──────────────────────────────────────┤
│ VIEWER  │ Dashboard, Onboarding                │
└─────────┴──────────────────────────────────────┘
```

---

## Key Files to Edit

**To change roles:**
```typescript
// app/lib/mockRole.ts
export function getUserRole(): userRole {
    return "admin";  // ← Change this
}
```

**To add menu items:**
```typescript
// app/lib/menuConfig.ts
{
  label: "New Item",
  href: "/new",
  allowedRoles: ["admin"],
}
```

**To create protected page:**
```tsx
// app/(protected)/mypage/page.tsx
<ProtectedRoute allowedRoles={["admin"]}>
  <h1>Admin Only</h1>
</ProtectedRoute>
```

---

## One-Page Learning Summary

1. **Three roles** exist: admin, validator, viewer
2. **RoleContext** shares role with all components
3. **ProtectedRoute** blocks unauthorized access
4. **Sidebar** shows filtered menu based on role
5. **Each page** can require specific roles
6. **TypeScript** ensures type safety
7. **Tailwind** styles the UI
8. **mockRole.ts** controls current role (for testing)

---

Keep this card handy while learning! 📋

