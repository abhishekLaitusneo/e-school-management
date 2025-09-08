import axios from "axios";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
    baseURL: 'https://2d104c343bea.ngrok-free.app', // change to your API URL
});

export default api;
