import "dotenv/config";

export const env = {
  PORT: Number(process.env.PORT || 3000),
  DB_HOST: process.env.DB_HOST || "localhost",
  DB_USER: process.env.DB_USER || "root",
  DB_PASSWORD: process.env.DB_PASSWORD || "567",
  DB_NAME: process.env.DB_NAME || "coworking_db",
  DB_PORT: Number(process.env.DB_PORT || 3306),
};