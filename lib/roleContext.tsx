"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Role, ROLES } from "./mockData";

type RoleContextType = {
  role: Role;
  setRole: (role: Role) => void;
  roleLabel: string;
  roleEmoji: string;
};

const RoleContext = createContext<RoleContextType>({
  role: "public",
  setRole: () => {},
  roleLabel: "訪客",
  roleEmoji: "👤",
});

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<Role>("public");

  useEffect(() => {
    const saved = localStorage.getItem("qbank_role") as Role | null;
    if (saved) setRoleState(saved);
  }, []);

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    localStorage.setItem("qbank_role", newRole);
  };

  const found = ROLES.find((r) => r.id === role);
  const roleLabel = found?.label ?? "訪客";
  const roleEmoji = found?.emoji ?? "👤";

  return (
    <RoleContext.Provider value={{ role, setRole, roleLabel, roleEmoji }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  return useContext(RoleContext);
}
