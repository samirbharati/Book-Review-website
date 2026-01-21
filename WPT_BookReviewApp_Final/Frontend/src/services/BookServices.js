import axios from "axios";
import { BOOK_API_URL } from "../constants/APIConstants";

function getAuthHeader() {
    const token = localStorage.getItem("token");
    if (!token) {
        console.warn("No token found in localStorage. Please log in first.");
    }
    return {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
}

export async function saveBook(formData) {
    return axios.post(`${BOOK_API_URL}/add`, formData, getAuthHeader());
}

export function getAllBooks() {
    return axios.get(`${BOOK_API_URL}/dashboard`, getAuthHeader());
}

export function deleteBook(Book_id) {
    return axios.delete(`${BOOK_API_URL}/${Book_id}`, getAuthHeader());
}

export function getBookById(Book_id) {
    return axios.get(`${BOOK_API_URL}/${Book_id}`, getAuthHeader());
}

// export function updateBook(Book_id, formData) {
//     return axios.put(`${BOOK_API_URL}/${Book_id}`, formData, getAuthHeader());
// }

export async function updateBook(Book_id, formData) {
    try {
        const response = await axios.put(
            `${BOOK_API_URL}/${Book_id}`,
            formData,
            getAuthHeader()
        );
        return response; // Axios response object
    } catch (error) {
        // Log full error for debugging
        console.error("updateBook error full object:", error);
        console.error("Server response (if available):", error.response?.data);

        // Throw with server message if available
        throw new Error(
            error.response?.data?.message || error.message || "Update failed"
        );
    }
}
