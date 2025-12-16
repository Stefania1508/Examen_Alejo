import { Request, Response } from "express";
import { userService } from "../services/user.service";

export const userController = {
  async getAll(req: Request, res: Response) {
    res.json({ ok: true, data: await userService.getAll() });
  },

  async getById(req: Request, res: Response) {
    const user = await userService.getById(Number(req.params.id));
    if (!user) return res.status(404).json({ ok: false, message: "Usuario no encontrado" });
    res.json({ ok: true, data: user });
  },

  async create(req: Request, res: Response) {
    await userService.create(req.body);
    res.status(201).json({ ok: true, message: "Usuario creado" });
  },

  async update(req: Request, res: Response) {
    await userService.update(Number(req.params.id), req.body);
    res.json({ ok: true, message: "Usuario actualizado" });
  },

  async remove(req: Request, res: Response) {
    await userService.remove(Number(req.params.id));
    res.status(204).send();
  },
};
