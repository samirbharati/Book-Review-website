import { compareSync, hashSync } from "bcrypt";
import { getConnectionObject } from "../config/DbConfig.js";
import jwt from "jsonwebtoken";

export async function registerUser(request, response) {
  try {
    const connection = getConnectionObject();
    const { name, email, phone, password } = request.body;
    const encryptedPassword = hashSync(password, 12);
    //const qry = `INSERT INTO user VALUES(${User_id}, '${First_name}', '${Last_name}', '${email}', '${phone}', '${encryptedPassword}')`;
    const qry = `INSERT INTO user(User_name, email, phone, password) VALUES('${name}', '${email}', '${phone}', '${encryptedPassword}')`;
    const [resultSet] = await connection.query(qry);
    if (resultSet.affectedRows === 1) {
      const token = jwt.sign({ email, role: "user" }, "admin1234");
      response.status(200).send({ token, message: "Login successful" });
    } else {
      response.status(500).send({ message: "User registration failed" });
    } 
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}

export async function userLogin(request, response) {
  try {
    const connection = getConnectionObject();
    const { phone, password } = request.body;
    const qry = `SELECT * FROM user WHERE phone='${phone}'`;
    const [rows] = await connection.query(qry);
    if (rows.length === 0) {
      response
        .status(400)
        .send({ message: "Login failed, phone doesn't exist" });
    } else {
      if (compareSync(password, rows[0].password)) {
        const token = jwt.sign(
          { userId: rows[0].User_id, role: "USER" },
          "admin1234"
        );
        response.status(200).send({ token, message: "Login successful" });
      } else {
        response
          .status(400)
          .send({ message: "Login failed, password is invalid" });
      }
      // compare the password
    }
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}
