import axios from "axios";
import { REVIEW_API_URL } from "../constants/APIConstants";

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



// Add a new review
export async function getAllReviews() {
    return axios.get(REVIEW_API_URL, getAuthHeader());
}


// Add a new review
export async function addReview(formData) {
    return axios.post(`${REVIEW_API_URL}/add`, formData, getAuthHeader());
}

// Get all reviews for a specific book
export async function getReviewsByBookId(Book_Id) {
    return axios.get(`${REVIEW_API_URL}/book/${Book_Id}`, getAuthHeader());
}

export async function updateReview(Review_Id, formData) {
    console.log(Review_Id);
    return axios.put(`${REVIEW_API_URL}/${Review_Id}`, formData,  getAuthHeader());
}


export function deleteReview(Review_Id) {
    console.log(Review_Id);
    return axios.delete(`${REVIEW_API_URL}/${Review_Id}`, getAuthHeader());
}

export function getReviewById(Review_Id) {
    console.log(getAuthHeader());
    return axios.get(`${REVIEW_API_URL}/${Review_Id}`, getAuthHeader());
}