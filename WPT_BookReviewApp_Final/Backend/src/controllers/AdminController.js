import { getConnectionObject } from "../config/DbConfig.js";
import { compareSync, hashSync } from "bcrypt";
import jwt from "jsonwebtoken";

export async function registerAdmin(request, response) {
  try {
    const connection = getConnectionObject();
    console.log(request.body);
    const { name, email, password, phone } = request.body;
    const encryptedPassword = hashSync(password, 12);
    //const query = `INSERT INTO admin VALUES(${admin_id}, '${admin_name}', '${email}', '${encryptedPassword}', '${phone}')`;
    const query = `INSERT INTO admin(admin_name, email, password, phone) VALUES( '${name}', '${email}', '${encryptedPassword}', '${phone}')`;
    const [resultSet] = await connection.query(query);
    if (resultSet.affectedRows === 1) {
      const token = jwt.sign({ email, role: "admin" }, "admin1234");
      response.status(200).send({ token, message: "Login successful" });
    } else {
      response.status(500).send({ message: "Admin registration failed" });
    }
  } catch (error) {
    console.log(error);
    if (error.errno === 1062) {
      response.status(400).send({ message: "Admin already registered" });
    } else {
      response.status(500).send({ message: "Something went wrong" });
    }
  }
}

export async function adminLogin(request, response) {
  try {
    const connection = getConnectionObject();
    const { phone, password } = request.body;
    const qry = `SELECT * FROM admin WHERE phone = '${phone}'`;
    const [rows] = await connection.query(qry);
    if (rows.length === 0) {
      response.status(400).send({ message: "Login failed, phone is invalid" });
    } else {
      if (compareSync(password, rows[0].Password)) {
        const token = jwt.sign({ adminId: rows[0].Admin_id }, "admin1234");
        response.status(200).send({ token, message: "Login successful" });
      } else {
        response
          .status(400)
          .send({ message: "Login failed, password is invalid" });
      }
    }
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}
