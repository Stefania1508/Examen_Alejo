import { pool } from "../config/db";
import { Booking } from "../models/booking.model";

const toMinutes = (t: string) => {
  const parts = t.split(":");
  const hh = Number(parts[0] || 0);
  const mm = Number(parts[1] || 0);
  return hh * 60 + mm;
};


const isPastDate = (date: string) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const d = new Date(date + "T00:00:00");
  return d < today;
};

export const bookingService = {
  async getAll() {
    const [rows] = await pool.query(
      "SELECT id, user_id AS userId, room_id AS roomId, date, start_time AS startTime, end_time AS endTime FROM bookings"
    );
    return rows;
  },

  async getById(id: number) {
    const [rows] = await pool.query(
      "SELECT id, user_id AS userId, room_id AS roomId, date, start_time AS startTime, end_time AS endTime FROM bookings WHERE id = ?",
      [id]
    );
    const data = rows as any[];
    return data[0] || null;
  },

  async getByRoom(roomId: number) {
    const [rows] = await pool.query(
      "SELECT id, user_id AS userId, room_id AS roomId, date, start_time AS startTime, end_time AS endTime FROM bookings WHERE room_id = ? ORDER BY date DESC, start_time ASC",
      [roomId]
    );
    return rows;
  },

  async create(data: Omit<Booking, "id">) {
    // Regla 2: endTime mayor que  startTime
    if (toMinutes(data.endTime) <= toMinutes(data.startTime)) {
      throw { status: 400, message: "endTime debe ser mayor que startTime" };
    }

    // Regla 4: no fechas pasadas
    if (isPastDate(data.date)) {
      throw { status: 400, message: "No puedes reservar en fechas anteriores" };
    }

    // Regla 3: debe existir user y room
    const [u] = await pool.query("SELECT id FROM users WHERE id = ?", [data.userId]);
    const users = u as any[];
    if (!users.length) throw { status: 404, message: "El usuario no existe" };

    const [r] = await pool.query("SELECT id FROM rooms WHERE id = ?", [data.roomId]);
    const rooms = r as any[];
    if (!rooms.length) throw { status: 404, message: "El room no existe" };

    // Regla 5: máximo 2 reservas por usuario al día
    const [countRows] = await pool.query(
      "SELECT COUNT(*) AS total FROM bookings WHERE user_id = ? AND date = ?",
      [data.userId, data.date]
    );
    const total = Number((countRows as any[])[0].total);
    if (total >= 2) throw { status: 409, message: "El usuario ya tiene 2 reservas" };

    // Regla 1: no solapes en la sala y día
    const [overlapRows] = await pool.query(
      `SELECT id FROM bookings
       WHERE room_id = ? AND date = ?
       AND (? < end_time) AND (? > start_time)
       LIMIT 1`,
      [data.roomId, data.date, data.startTime, data.endTime]
    );
    if ((overlapRows as any[]).length) {
      throw { status: 409, message: "La reserva se crusa con otra reserva" };
    }

    await pool.query(
      "INSERT INTO bookings (user_id, room_id, date, start_time, end_time) VALUES (?, ?, ?, ?, ?)",
      [data.userId, data.roomId, data.date, data.startTime, data.endTime]
    );
  },

  async remove(id: number) {
    const booking = await this.getById(id);
    if (!booking) throw { status: 404, message: "Booking no encontrado" };

    await pool.query("DELETE FROM bookings WHERE id = ?", [id]);
  },
};
