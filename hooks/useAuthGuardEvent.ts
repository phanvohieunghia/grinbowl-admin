"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { EVENTS } from "@/constants/events";

export function useAuthGuardEvent() {
  const router = useRouter();

  useEffect(() => {
    const handler = () => router.replace(ROUTES.SIGN_IN);
    window.addEventListener(EVENTS.AUTH_UNAUTHORIZED, handler);
    return () => window.removeEventListener(EVENTS.AUTH_UNAUTHORIZED, handler);
  }, [router]);
}
