import { api } from "@/lib/axios";
import type { AuthTokenResponse, LoginRequest } from "./auth.type";
import type { SuccessResponse } from "@/types/api";

const BASE_URL = "/auth";

export const login = (data: LoginRequest) =>
  api
    .post<SuccessResponse<AuthTokenResponse>>(`${BASE_URL}/login`, data)
    .then((res) => res.data.data);
