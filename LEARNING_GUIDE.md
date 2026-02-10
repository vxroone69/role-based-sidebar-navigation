# 🎓 Learning Guide: Building Role-Based Dashboard

## What We Built So Far

### 1. **AccessDenied Component** (`app/components/AccessDenied.tsx`)
**What it does:** Shows a user-friendly error page when they try to access content they're not authorized to see.

**Key Concepts:**
- `Link` component for navigation (client-side, faster than regular links)
- Tailwind CSS for styling
- HTML structure with semantic meaning (403 error code)

---

### 2. **RoleContext** (`app/context/RoleContext.tsx`)
**What it does:** Allows any component in the app to access the current user's role without passing it through props.

**Key Concepts Explained:**

```typescript
const RoleContext = createContext<RoleContextType | undefined>(undefined);
```
- **`createContext`**: Creates a React context object
- **Type `<RoleContextType | undefined>`**: The context can contain role data or be undefined
- **Why undefined?**: To detect if someone uses the hook outside the provider

```typescript
export function RoleProvider({ children }: { children: React.ReactNode }) {
  const role = getUserRole();
  return <RoleContext.Provider value={{ role }}>{children}</RoleContext.Provider>;
}
```
- **Provider pattern**: Wraps your app and provides role data to all children
- **`children`**: Any content inside `<RoleProvider>` receives the context

```typescript
export function useRole(): userRole {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error("useRole must be used within a RoleProvider");
  }
  return context.role;
}
```
- **Custom Hook**: Makes it easy to access role anywhere
- **Error handling**: Prevents bugs if used wrong

**How to use:**
```typescript
// In any component wrapped by RoleProvider:
const role = useRole();  // Returns "admin", "validator", or "viewer"
```

---

### 3. **ProtectedRoute Component** (`app/components/ProtectedRoute.tsx`)
**What it does:** Checks if user has permission before showing content.

**Key Concepts:**

```typescript
const isAuthorized = allowedRoles.includes(role);
```
- **`.includes()`**: Checks if role exists in the allowedRoles array
- **Returns boolean**: true if authorized, false if not

```typescript
return isAuthorized ? <>{children}</> : <AccessDenied />;
```
- **Ternary operator**: Short if/else for JSX
- **Meaning**: "If authorized, show children. Otherwise, show AccessDenied"
- **`<>` and `</>`**: Fragment - wraps multiple elements without adding a div

---

## How It All Works Together

```
User visits /validation
↓
Protected page checks: allowedRoles={["admin", "validator"]}
↓
ProtectedRoute calls useRole() → gets "viewer"
↓
Checks: "viewer".includes(["admin", "validator"]) → false
↓
Shows <AccessDenied /> component
```

---

## What's Next?

Now we'll build actual pages that use these components:
1. Dashboard page (visible to all roles)
2. Validation page (only admin & validator)
3. User Management page (only admin)

---

## Syntax Cheat Sheet

| Syntax | Meaning |
|--------|---------|
| `"use client"` | This component runs in browser (uses hooks) |
| `createContext<Type>()` | Creates a context for sharing data |
| `useContext()` | Gets data from context |
| `.includes()` | Checks if array contains item |
| `?:` | Conditional (if ? then : else) |
| `<>{children}</>` | Fragment - invisible wrapper |
| `export function` | Lets other files import this |

