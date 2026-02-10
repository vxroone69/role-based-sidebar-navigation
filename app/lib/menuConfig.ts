import { userRole } from "./mockRole";

export interface MenuItem {
    label: string;
    href: string;
    allowedRoles: userRole[];
}

export const menuItems: MenuItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    allowedRoles: ["admin", "validator", "viewer"],
  },
  {
    label: "Onboarding",
    href: "/onboarding",
    allowedRoles: ["admin", "validator", "viewer"],
  },
  {
    label: "Validation",
    href: "/validation",
    allowedRoles: ["admin", "validator"],
  },
  {
    label: "Templates",
    href: "/templates",
    allowedRoles: ["admin"],
  },
  {
    label: "User Management",
    href: "/user-management",
    allowedRoles: ["admin"],
  },
];

export function getMenuItemsForRole(role: userRole): MenuItem[] {
    return menuItems.filter(item => item.allowedRoles.includes(role));
}
