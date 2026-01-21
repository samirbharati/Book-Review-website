import { hashSync } from "bcrypt";
import { getConnectionObject } from "../config/DbConfig.js";

export async function createAuthor(request, response) {
  const connection = getConnectionObject();
  try {
    console.log( request.body);
    const { Author_id, Author_name, Email, Phone } = request.body;
    
    const qry = `INSERT INTO author (Author_id, Author_name, Email, Phone) VALUES (${Author_id}, '${Author_name}', '${Email}', '${Phone}')`;
    const [resultSet] = await connection.query(qry);

    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Author Added Successfully" });
    } 
    } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}


export async function updateAuthor(request, response) {
  try {
    const connection = getConnectionObject();
    const { author_id, author_name, email, password } = request.body;
    const encryptedPassword = hashSync(password, 10);
    const qry = `UPDATE author SET author_id=?, author_name=?, email=?, password=? WHERE author_id=?`;
    const [resultSet] = await connection.query(qry, [author_id, author_name, email, encryptedPassword, request.params.author_id]);

    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Author Updated" });
    } else {
      response.status(500).send({ message: "Author update failed" });
    }
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}

export async function getAllAuthors(request, response) {
  try {
    const connection = getConnectionObject();
    const qry = `SELECT * FROM author`;
    const [rows] = await connection.query(qry);
    console.log(rows);
    response.status(200).send(rows);
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}

export async function deleteAuthorById(request, response) {
  try {
    const connection = getConnectionObject();
    const qry = `DELETE FROM author WHERE Author_id=?`;
    const [resultSet] = await connection.query(qry, [request.params.Author_id]);

    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Author Deleted" });
    }
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}
