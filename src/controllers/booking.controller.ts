import { Request, Response } from "express";
import { bookingService } from "../services/booking.service";

export const bookingController = {
  async getAll(req: Request, res: Response) {
    res.json({ ok: true, data: await bookingService.getAll() });
  },

  async getById(req: Request, res: Response) {
    const booking = await bookingService.getById(Number(req.params.id));
    if (!booking) return res.status(404).json({ ok: false, message: "Booking no encontrado" });
    res.json({ ok: true, data: booking });
  },

  async getByRoom(req: Request, res: Response) {
    res.json({ ok: true, data: await bookingService.getByRoom(Number(req.params.id)) });
  },

  async create(req: Request, res: Response) {
    await bookingService.create(req.body);
    res.status(201).json({ ok: true, message: "Booking creado" });
  },

  async remove(req: Request, res: Response) {
    await bookingService.remove(Number(req.params.id));
    res.status(204).send();
  },
};
