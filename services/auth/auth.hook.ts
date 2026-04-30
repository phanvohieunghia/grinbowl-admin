import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { login } from "./auth.api";
import { ROUTES } from "@/constants/routes";
import { saveToken } from "@/lib/token";

export const useLogin = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: login,
    onSuccess: ({ access_token }) => {
      saveToken(access_token);
      router.replace(ROUTES.HOME);
    },
  });
};
