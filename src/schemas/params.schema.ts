import { z } from "zod";

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive("El id debe ser mayor a 0"),
});