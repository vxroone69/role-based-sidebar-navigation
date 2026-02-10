# 📖 TypeScript Essentials for This Project

## What is TypeScript?

**JavaScript** = Write code without telling types
```javascript
function add(a, b) {
  return a + b;
}
add(5, 10);      // ✅ Works: 15
add("5", "10");  // ✅ Works: "510" (unexpected!)
```

**TypeScript** = Tell types upfront, catch errors early
```typescript
function add(a: number, b: number): number {
  return a + b;
}
add(5, 10);      // ✅ Works: 15
add("5", "10");  // ❌ Error: strings not allowed
```

---

## Types Used in Your Application

### **1. Basic Types**

```typescript
// String
const name: string = "John";
const message: string = "Hello";

// Number
const age: number = 25;
const price: number = 99.99;

// Boolean
const isAdmin: boolean = true;
const isActive: boolean = false;

// Any (avoid this - defeats purpose of TypeScript)
const anything: any = "could be anything";

// Undefined & Null
const notSet: undefined = undefined;
const empty: null = null;
```

### **2. Literal Types (Specific Values)**

```typescript
// Can ONLY be one specific value
type userRole = "admin" | "validator" | "viewer";

const role1: userRole = "admin";      // ✅ OK
const role2: userRole = "validator";  // ✅ OK
const role3: userRole = "viewer";     // ✅ OK
const role4: userRole = "guest";      // ❌ Error: "guest" not allowed
```

This is **super useful** for your roles!

### **3. Arrays**

```typescript
// Array of strings
const names: string[] = ["John", "Jane", "Bob"];
const names2: Array<string> = ["John", "Jane"];

// Array of numbers
const ages: number[] = [25, 30, 35];

// Array of objects
const users: { name: string; age: number }[] = [
  { name: "John", age: 25 },
  { name: "Jane", age: 30 }
];

// Array of mixed types (use union)
const mixed: (string | number)[] = ["John", 25, "Jane"];
```

### **4. Objects & Interfaces**

**Interface** = Blueprint for object shape

```typescript
// Define what a MenuItem must look like
interface MenuItem {
  label: string;
  href: string;
  allowedRoles: userRole[];
}

// Create object following blueprint
const dashboardItem: MenuItem = {
  label: "Dashboard",
  href: "/dashboard",
  allowedRoles: ["admin", "validator", "viewer"]
};

// This would be an error:
const badItem: MenuItem = {
  label: "Bad",
  // Missing href and allowedRoles!
};
```

### **5. Union Types** (One of Multiple Types)

```typescript
// Can be either string or number
type ID = string | number;

const userId1: ID = "user-123";  // ✅ String ID
const userId2: ID = 456;          // ✅ Number ID
const userId3: ID = true;         // ❌ Error: boolean not allowed
```

### **6. Optional Properties** (Can be undefined)

```typescript
interface User {
  name: string;           // Required
  email: string;          // Required
  phone?: string;         // Optional (can be undefined)
  bio?: string;           // Optional
}

const user1: User = {
  name: "John",
  email: "john@example.com"
  // phone omitted - that's OK
};

const user2: User = {
  name: "Jane",
  email: "jane@example.com",
  phone: "123-456-7890"  // Included - also OK
};
```

### **7. Generic Types** (Variables for types)

```typescript
// Think of generics like function parameters, but for types
// Context<T> = T is whatever type you put in

interface RoleContextType {
  role: userRole;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);
// This says: RoleContext contains RoleContextType, or undefined

// Real-world example:
function getFirstItem<T>(array: T[]): T {
  return array[0];
}

getFirstItem([1, 2, 3]);           // Returns number
getFirstItem(["a", "b", "c"]);     // Returns string
```

---

## Functions with TypeScript

### **Function Parameters**

```typescript
// Basic function with types
function greet(name: string): string {
  return `Hello, ${name}`;
}

greet("John");    // ✅ "Hello, John"
greet(123);       // ❌ Error: number not allowed

// Multiple parameters
function add(a: number, b: number): number {
  return a + b;
}

// Optional parameter
function sayHello(name?: string): void {
  if (name) {
    console.log(`Hello, ${name}`);
  } else {
    console.log("Hello!");
  }
}
```

### **Arrow Functions**

```typescript
// Regular function
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function (same thing)
const add = (a: number, b: number): number => {
  return a + b;
};

// Shorter arrow function
const add = (a: number, b: number): number => a + b;
```

### **Functions with Objects (Destructuring)**

```typescript
interface Props {
  name: string;
  age: number;
}

// Long way
function showUser(props: Props) {
  console.log(props.name);
  console.log(props.age);
}

// Short way (destructuring)
function showUser({ name, age }: Props) {
  console.log(name);
  console.log(age);
}

showUser({ name: "John", age: 25 });
```

---

## Your Project's TypeScript

### **1. mockRole.ts**
```typescript
export type userRole = "admin" | "validator" | "viewer";
// Defines that userRole can only be one of 3 values

export function getUserRole(): userRole {
  // Function returns a userRole
  return "admin";
}
```

### **2. menuConfig.ts**
```typescript
export interface MenuItem {
  label: string;
  href: string;
  allowedRoles: userRole[];
  // allowedRoles is an array of userRole values
}

export const menuItems: MenuItem[] = [
  // menuItems is an array of MenuItem objects
];
```

### **3. RoleContext.tsx**
```typescript
interface RoleContextType {
  // Defines context structure
  role: userRole;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);
// Generic type <> specifies what context contains
```

---

## Common TypeScript Patterns in React

### **Component Props**

```typescript
// Define what props component accepts
interface HeaderProps {
  role: userRole;
}

// Component receives props with specific type
export default function Header({ role }: HeaderProps) {
  return <div>Role: {role}</div>;
}

// Use component - TypeScript checks props
<Header role="admin" />      // ✅ OK
<Header role="guest" />      // ❌ Error
```

### **State with Types**

```typescript
// Coming later - using useState:
const [count, setCount] = useState<number>(0);
const [name, setName] = useState<string>("");
const [user, setUser] = useState<User | null>(null);
```

### **Event Handlers**

```typescript
function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
  console.log(event.target);
}

<button onClick={handleClick}>Click me</button>
```

---

## Type vs Interface

Both define object shapes, but slightly different:

```typescript
// Interface - can be merged
interface User {
  name: string;
}
interface User {
  email: string;
}
// Now User has both name and email!

// Type - cannot be merged
type User = { name: string };
type User = { email: string };  // ❌ Error: duplicate name

// Interfaces are better for objects
// Types are better for primitives and unions
```

---

## Checking for Errors

### **How TypeScript Catches Mistakes**

```typescript
interface Task {
  id: number;
  title: string;
  completed: boolean;
}

const task: Task = {
  id: 1,
  title: "Learn TypeScript",
  // Missing 'completed'!  ← TypeScript error
};

const task: Task = {
  id: 1,
  title: "Learn TypeScript",
  completed: "yes"  // ❌ Error: should be boolean, not string
};

const task: Task = {
  id: 1,
  title: "Learn TypeScript",
  completed: true,
  priority: "high"  // ❌ Error: priority not in interface
};
```

---

## Practice Exercises

### **Exercise 1: Create a Product Interface**
```typescript
// Define an interface for:
// - Product name (string)
// - Price (number)
// - In stock (boolean)
// - Category (one of: "electronics", "clothing", "food")

// Then create a product object following the interface
```

**Solution:**
```typescript
type ProductCategory = "electronics" | "clothing" | "food";

interface Product {
  name: string;
  price: number;
  inStock: boolean;
  category: ProductCategory;
}

const laptop: Product = {
  name: "Laptop",
  price: 999,
  inStock: true,
  category: "electronics"
};
```

### **Exercise 2: Create a Function**
```typescript
// Create a function that:
// - Takes name and age as parameters
// - Returns a string message
// - Add type annotations

// Hint:
function createMessage(name: ???, age: ???): string {
  return `${name} is ${age} years old`;
}
```

**Solution:**
```typescript
function createMessage(name: string, age: number): string {
  return `${name} is ${age} years old`;
}

createMessage("John", 25);  // ✅ "John is 25 years old"
createMessage("Jane", "30"); // ❌ Error: age must be number
```

### **Exercise 3: Optional Properties**
```typescript
// Modify the Product interface:
// - description is optional
// - reviews is optional (should be an array of numbers)

interface Product {
  name: string;
  price: number;
  description?: string;     // Optional
  reviews?: number[];       // Optional array of numbers
}

const product1: Product = { name: "Laptop", price: 999 };
const product2: Product = { 
  name: "Phone", 
  price: 699,
  description: "Great phone",
  reviews: [5, 4, 5, 4]
};
```

---

## Troubleshooting TypeScript Errors

### **Error: "Property 'X' does not exist"**
```typescript
interface User { name: string; }
const user: User = { name: "John" };
console.log(user.email);  // ❌ Error: email doesn't exist in User

// Fix: Add to interface
interface User { 
  name: string; 
  email: string;  // Add this
}
```

### **Error: "Type 'X' is not assignable to type 'Y'"**
```typescript
const age: number = "25";  // ❌ Error: string ≠ number

// Fix: Use correct type
const age: number = 25;    // ✅ OK
```

### **Error: "Cannot find name 'X'"**
```typescript
console.log(userName);  // ❌ Error: userName not defined

// Fix: Define the variable
const userName = "John";
console.log(userName);  // ✅ "John"
```

---

## Summary

**TypeScript helps you by:**
- ✅ Catching type errors before running code
- ✅ Providing autocomplete in editor
- ✅ Making code self-documenting (types show intent)
- ✅ Preventing bugs related to wrong data types

**In your project:**
- `type userRole` - Defines possible user roles
- `interface MenuItem` - Defines menu item structure
- `<T>` generics - Makes components reusable with different types

**Key takeaway:** Types are like contracts - "This function will receive a number and return a string, guaranteed!"

