"use client";

import React, { createContext, useContext } from "react";
import { userRole, getUserRole } from "../lib/mockRole";

// Define the shape of the context
interface RoleContextType {
  role: userRole;
}

// Create the context with an initial value of undefined
const RoleContext = createContext<RoleContextType | undefined>(undefined);

// Provider component that wraps your app
export function RoleProvider({ children }: { children: React.ReactNode }) {
  // Get the current user role
  const role = getUserRole();

  return (
    <RoleContext.Provider value={{ role }}>
      {children}
    </RoleContext.Provider>
  );
}

// Custom hook to use the RoleContext
export function useRole(): userRole {
  const context = useContext(RoleContext);
  
  // Error handling if context is used outside of provider
  if (context === undefined) {
    throw new Error("useRole must be used within a RoleProvider");
  }
  
  return context.role;
}
