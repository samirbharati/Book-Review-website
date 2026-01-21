import { getConnectionObject } from "../config/DbConfig.js";
 
export async function addReview(request, response) {
  try {
    const connection = getConnectionObject();
    const { User_id, Book_Id, Rating, Comment } = request.body;

    if (!User_id || !Book_Id || !Rating) {
      return response.status(400).send({ message: "User_id, Book_Id, and Rating are required" });
    }

    const qry = `INSERT INTO review (User_id, Book_Id, Rating, Comment) VALUES (${User_id}, ${Book_Id}, '${Rating}', '${Comment}')`;
    const [result] = await connection.query(qry);

    if (result.affectedRows === 1) {
      response.status(200).send({ message: "Review added successfully" });
    } else {
      response.status(500).send({ message: "Failed to add review" });
    }
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Something went wrong", error: error.sqlMessage });
  }
}
export async function getReviewsByBookId(request, response) {
  console.log("This is query brfore!!!!!!!!!!!!!!!!!!!!!!");
  try {
    const connection = getConnectionObject();
    const bookId = request.params.Book_Id;
    console.log(bookId);

    const qry = `SELECT r.Review_Id, r.Rating, r.Comment, r.ReviewDate, u.User_name AS UserName FROM review r
      JOIN user u ON r.User_id = u.User_id
      WHERE r.Book_Id = ?
      ORDER BY r.ReviewDate DESC`;

    const [rows] = await connection.query(qry, [bookId]);
  
    console.log(rows);
    response.status(200).send(rows);
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}

export async function getAllReviews(request, response) {
  try {
    const connection = getConnectionObject();
    const qry = `SELECT r.Review_Id, r.Rating, r.Comment, r.ReviewDate,u.User_name AS UserName, b.Title AS BookName
      FROM Review r
      JOIN User u ON u.User_id = r.User_id
      JOIN Book b ON b.Book_Id = r.Book_Id
      ORDER BY r.Review_Id;`;
    const [rows] = await connection.query(qry);
    response.status(200).send(rows);
    console.log(rows);
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}


export async function getReviewById(request, response) {
  try {
    
    const connection = getConnectionObject();
    const qry = `SELECT * FROM Review WHERE Review_Id=${request.params.Review_Id}`;
    const [rows] = await connection.query(qry);
    
      response.status(200).send(rows[0]);

  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}

export async function updateReview(request, response) {
  try {
    const connection = getConnectionObject();
    const { Rating, Comment} = request.body;
    const qry = `UPDATE Review SET Rating='${Rating}', Comment='${Comment}' WHERE Review_Id=${request.params.Review_Id}`;
    const [resultSet] = await connection.query(qry);
    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Review Updated" });
    } else {
      response.status(500).send({ message: "Review update operation failed" });
    }
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}


export async function deleteReviewId(request, response) {
  try {
    const connection = getConnectionObject();
    console.log(request.body);
    const qry = `DELETE FROM Review WHERE Review_Id=${request.params.Review_Id}`;
    const [resultSet] = await connection.query(qry);
    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Reveiw Deleted" });
    }
  } catch (error) {
    console.log(error);
    response.status(500).send({ message: "Something went wrong" });
  }
}