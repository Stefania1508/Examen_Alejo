import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
  // Errores de validacion Zod
  if (err instanceof ZodError) {
    return res.status(400).json({
      ok: false,
      message: "Error de validación",
      errors: err.issues.map(i => ({
        campo: i.path.join("."),
        mensaje: i.message
      }))
    });
  }

  // Errores que mandados
  if (err?.status && err?.message) {
    return res.status(err.status).json({ ok: false, message: err.message });
  }

  console.error(err);
  return res.status(500).json({ ok: false, message: "Error del servidor" });
};
