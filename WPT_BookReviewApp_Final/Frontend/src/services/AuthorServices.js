import axios from "axios";
import { AUTHOR_API_URL } from "../constants/APIConstants";

// Fetch all authors
export async function getAllAuthors() {
  return await axios.get(AUTHOR_API_URL);
}

// Add a new author
export async function addAuthor(authorData) {
  return await axios.post(AUTHOR_API_URL, authorData);
}

// Delete author by ID
export async function deleteAuthor(Author_id ) {
  console.log(Author_id);
  return await axios.delete(`${AUTHOR_API_URL}/${Author_id}`);
}
