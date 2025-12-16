import { Request, Response } from "express";
import { roomService } from "../services/room.service";

export const roomController = {
  async getAll(req: Request, res: Response) {
    res.json({ ok: true, data: await roomService.getAll() });
  },

  async getById(req: Request, res: Response) {
    const room = await roomService.getById(Number(req.params.id));
    if (!room) return res.status(404).json({ ok: false, message: "Room no encontrado" });
    res.json({ ok: true, data: room });
  },

  async create(req: Request, res: Response) {
    await roomService.create(req.body);
    res.status(201).json({ ok: true, message: "Room creado" });
  },

  async update(req: Request, res: Response) {
    await roomService.update(Number(req.params.id), req.body);
    res.json({ ok: true, message: "Room actualizado" });
  },

  async remove(req: Request, res: Response) {
    await roomService.remove(Number(req.params.id));
    res.status(204).send();
  },
};
