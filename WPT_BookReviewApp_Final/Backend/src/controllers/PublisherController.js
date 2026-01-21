import { getConnectionObject } from "../config/DbConfig.js";

export async function createPublisher(request, response) {
  const connection = getConnectionObject();
  console.log(request.body);
  const { Publisher_Id, Publisher_Name, Email, Phone } = request.body;
  const qry = `INSERT INTO publisher VALUES(${Publisher_Id}, '${Publisher_Name}', '${Email}','${Phone}')`;
  const [resultSet] = await connection.query(qry);
  if (resultSet.affectedRows === 1) {
    response.status(200).send({ message: "Publisher Created Successfully" });
  } 
}

export async function getAllPublishers(request, response) {
  const connection = getConnectionObject();
  try {
    const qry = `SELECT * FROM publisher`;
    const [rows] = await connection.query(qry);

      response.status(200).send(rows);

  } catch (error) {
    response.status(500).send({ message: "Something went wrong" });
  }
}

export async function deletePublisherById(request, response) {
  const connection = getConnectionObject();
  try {
    console.log(request.body);
    const qry = `DELETE FROM publisher WHERE Publisher_Id = ?`;
    const [resultSet] = await connection.query(qry, [request.params.Publisher_Id]);
    if (resultSet.affectedRows === 1) {
      response.status(200).send({ message: "Publisher deleted successfully" });
    }
  } catch (error) {
    response.status(500).send({ message: "Something went wrong" });
  }
}
