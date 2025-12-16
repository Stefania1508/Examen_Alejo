import { z } from "zod";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

export const createBookingSchema = z.object({
  userId: z.number().int().positive("El id de usuario debe ser mayor a  0"),
  roomId: z.number().int().positive("El id de room debe ser mayor a 0"),
  date: z.string().regex(dateRegex, "date con este formato YYYY-MM-DD"),
  startTime: z.string().regex(timeRegex, "startTime con este formato  HH:mm"),
  endTime: z.string().regex(timeRegex, "endTime con este formato HH:mm"),
});
