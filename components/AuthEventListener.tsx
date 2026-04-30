"use client";

import { useAuthGuardEvent } from "@/hooks/useAuthGuardEvent";

export default function AuthEventListener() {
  useAuthGuardEvent();
  return null;
}
