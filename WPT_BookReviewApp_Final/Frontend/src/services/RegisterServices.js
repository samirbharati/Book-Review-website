import axios from "axios";
import { getToken } from "./TokenServices";
import { ADMIN_API_URL, USER_API_URL } from "../constants/APIConstants";



export function getAuthHeader(){
    const token = getToken();
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
}

export function registerAdmin(formData){
    return axios.post(`${ADMIN_API_URL}/register`, formData)
}


export function registerUser(formData){
    return axios.post(`${USER_API_URL}/register`, formData)
}