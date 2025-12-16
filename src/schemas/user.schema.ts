import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().min(2, "Su nombre debe tener mínimo 2 caracteres"),
  email: z.string().email("El email no es valido "),
});

export const updateUserSchema = createUserSchema.partial();
