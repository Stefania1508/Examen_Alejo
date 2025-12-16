import { pool } from "../config/db";
import { User } from "../models/user.model";

export const userService = {
  async getAll(): Promise<User[]> {
    const [rows] = await pool.query("SELECT id, name, email FROM users");
    return rows as User[];
  },

  async getById(id: number): Promise<User | null> {
    const [rows] = await pool.query("SELECT id, name, email FROM users WHERE id = ?", [id]);
    const data = rows as User[];
    return data[0] || null;
  },

  async create(data: Omit<User, "id">) {
    try {
      await pool.query("INSERT INTO users (name, email) VALUES (?, ?)", [data.name, data.email]);
    } catch (e: any) {
      if (e?.code === "ER_DUP_ENTRY") throw { status: 409, message: "El email ya existe" };
      throw e;
    }
  },

  async update(id: number, data: Partial<Omit<User, "id">>) {
    const user = await this.getById(id);
    if (!user) throw { status: 404, message: "Usuario no encontrado" };

    const name = data.name ?? user.name;
    const email = data.email ?? user.email;

    try {
      await pool.query("UPDATE users SET name = ?, email = ? WHERE id = ?", [name, email, id]);
    } catch (e: any) {
      if (e?.code === "ER_DUP_ENTRY") throw { status: 409, message: "El email ya existe" };
      throw e;
    }
  },

  async remove(id: number) {
    const user = await this.getById(id);
    if (!user) throw { status: 404, message: "Usuario no encontrado" };

    await pool.query("DELETE FROM users WHERE id = ?", [id]);
  },
};
