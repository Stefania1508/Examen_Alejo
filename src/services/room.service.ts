import { pool } from "../config/db";
import { Room } from "../models/room.model";

export const roomService = {
  async getAll(): Promise<Room[]> {
    const [rows] = await pool.query("SELECT id, name, capacity FROM rooms");
    return rows as Room[];
  },

  async getById(id: number): Promise<Room | null> {
    const [rows] = await pool.query("SELECT id, name, capacity FROM rooms WHERE id = ?", [id]);
    const data = rows as Room[];
    return data[0] || null;
  },

  async create(data: Omit<Room, "id">) {
    try {
      await pool.query("INSERT INTO rooms (name, capacity) VALUES (?, ?)", [data.name, data.capacity]);
    } catch (e: any) {
      if (e?.code === "ER_DUP_ENTRY") throw { status: 409, message: "Ya existe una sala con ese nombre" };
      throw e;
    }
  },

  async update(id: number, data: Partial<Omit<Room, "id">>) {
    const room = await this.getById(id);
    if (!room) throw { status: 404, message: "Room no encontrado" };

    const name = data.name ?? room.name;
    const capacity = data.capacity ?? room.capacity;

    try {
      await pool.query("UPDATE rooms SET name = ?, capacity = ? WHERE id = ?", [name, capacity, id]);
    } catch (e: any) {
      if (e?.code === "ER_DUP_ENTRY") throw { status: 409, message: "Ya existe una sala con ese nombre" };
      throw e;
    }
  },

  async remove(id: number) {
    const room = await this.getById(id);
    if (!room) throw { status: 404, message: "Room no encontrado" };

    await pool.query("DELETE FROM rooms WHERE id = ?", [id]);
  },
};
