"use client";

import { useEffect, useState } from "react";
import { getUser } from "@/lib/auth";

export interface AuthUser {
  id: number;
  username: string;
  name: string;
  role: string;
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const currentUser = getUser();

    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  return {
    user,
  };
}