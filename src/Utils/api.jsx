import axios from 'axios';

export const api = axios.create({
    baseURL: "https://edukative-be.onrender.com/api/v1",
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
})