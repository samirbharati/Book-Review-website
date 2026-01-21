import { getConnectionObject } from "../config/DbConfig.js";

export async function addBook(request, response) {
  try {
    console.log("Book Data Received:", request.body);
    const connection = await getConnectionObject();
    const { Title, Genre, Published_Date, Author_id, Publisher_Id } =
      request.body;

    const qry = `INSERT INTO book (Title, Genre, Published_Date, Author_id, Publisher_Id)
                  VALUES ('${Title}', '${Genre}', '${Published_Date}', ${Author_id}, ${Publisher_Id})`;

    const [resultSet] = await connection.query(qry);
    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Book Added" });
    } else {
      response.status(500).send({ message: "Cannot add Book at this time" });
    }
  } catch (error) {
    console.log("Error while adding book:", error);
    response.status(500).send({ message: "Something went wrong" });
  }
}

export async function updateBook(request, response) {
  try {
    const connection = getConnectionObject();
    const { Title, Genre, Published_Date } = request.body;
    const qry = `UPDATE Book SET Title='${Title}', Genre='${Genre}', Published_Date='${Published_Date}' WHERE Book_Id=${request.params.Book_Id}`;
    const [resultSet] = await connection.query(qry);
    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Book Updated" });
    } else {
      response.status(500).send({ message: "Book update operation failed" });
    }
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}

export async function getAllBooks(request, response) {
  try {
    const connection = getConnectionObject();
    const qry = `SELECT b.Book_Id, b.Title, b.Genre, b.Published_Date, a.Author_name AS Author, p.Publisher_Name AS Publisher
      FROM book b
      JOIN author a ON b.Author_id = a.Author_id
      JOIN publisher p ON b.Publisher_Id = p.Publisher_Id
      ORDER BY b.Book_Id;`;
    const [rows] = await connection.query(qry);
    response.status(200).send(rows);
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}

export async function getBookById(request, response) {
  try {
    const connection = getConnectionObject();
    const qry = `SELECT b.Book_Id, b.Title, b.Genre, b.Published_Date, a.Author_name AS Author, p.Publisher_Name AS Publisher
      FROM book b
      JOIN author a ON b.Author_id = a.Author_id
      JOIN publisher p ON b.Publisher_Id = p.Publisher_Id
      WHERE b.Book_Id=${request.params.Book_id}`;
    const [rows] = await connection.query(qry);
    if (rows.length === 0) {
      response.status(404).send({ message: "Book not found" });
    } else {
      response.status(200).send(rows[0]);
    }
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}

export async function deleteBookById(request, response) {
  try {
    const connection = getConnectionObject();
    const qry = `DELETE FROM Book WHERE Book_Id=${request.params.Book_id}`;
    const [resultSet] = await connection.query(qry);
    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Book Deleted" });
    } else {
      response.status(404).send({ message: "Book not found" });
    }
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}
