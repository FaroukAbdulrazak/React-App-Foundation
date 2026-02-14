import { api } from "@/shared/services/axios";

export const login = (data: { email: string; password: string }) =>
  api.post("/auth/login", data);
