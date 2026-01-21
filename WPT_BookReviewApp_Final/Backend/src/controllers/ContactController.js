import { getConnectionObject } from "../config/DbConfig.js";

export async function addContactMessage(req, res) {
  try {
    const connection = await getConnectionObject();
    const { name, email, message } = req.body;

    const qry = `INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)`;
    const [result] = await connection.query(qry, [name, email, message]);

    if (result.affectedRows === 1) {
      res.status(200).send({ message: "Message sent successfully" });
    } else {
      res.status(500).send({ message: "Failed to save message" });
    }
  } catch (error) {
    console.error("Error saving contact message:", error);
    res.status(500).send({ message: "Something went wrong" });
  }
}
