import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData } from "../schemas/login.schema";

export const useLoginForm = () =>
  useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });
