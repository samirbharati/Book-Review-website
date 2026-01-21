import { createConnection } from "mysql2/promise";

let connection = null;

export async function connectDb() {
  try {
    connection = await createConnection({
      host: "localhost",
      user: "root",
      password: "cdac",
      port: 3306,
      database: "bookreviewapp",
    });
    console.log("Database connected successfully!");

  } catch (error) {
    console.log("Error in connecting to database");
    console.log(error);
  }
  return connection;
}

export function getConnectionObject() {
  return connection;
}
