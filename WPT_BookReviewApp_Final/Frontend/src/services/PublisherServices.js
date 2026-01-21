import axios from "axios";
import {PUBLISHER_API_URL } from "../constants/APIConstants";

// Fetch all publishers
export async function getAllPublisher() {
  return await axios.get(`${PUBLISHER_API_URL}`);
}

// Add a new publishers
export async function addPublisher(formData) {
  return await axios.post(PUBLISHER_API_URL, formData);
}

// Delete publishers by ID
export async function deletePublisher(Publisher_Id) {
  console.log(Publisher_Id);
  return await axios.delete(`${PUBLISHER_API_URL}/${Publisher_Id}`);
}