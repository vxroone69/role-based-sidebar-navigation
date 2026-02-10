"use client";

import { ReactNode } from "react";
import { userRole } from "../lib/mockRole";
import { useRole } from "../context/RoleContext";
import AccessDenied from "./AccessDenied";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: userRole[];
}

/**
 * ProtectedRoute Component
 * 
 * This component checks if the current user's role is allowed to view the content.
 * If not allowed, it shows the AccessDenied component.
 * 
 * Usage:
 * <ProtectedRoute allowedRoles={["admin", "validator"]}>
 *   <YourPageContent />
 * </ProtectedRoute>
 */
export default function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  // Get the current user's role from context
  const role = useRole();

  // Check if the user's role is in the allowedRoles array
  const isAuthorized = allowedRoles.includes(role);

  // Show content if authorized, otherwise show AccessDenied
  return isAuthorized ? <>{children}</> : <AccessDenied />;
}
