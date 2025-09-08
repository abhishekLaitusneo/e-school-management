import api from "../apiConfig";

// endpoints here
const AUTH_ENDPOINTS = {
  LOGIN: "/api/auth/login",
};

// login api 
export const login = async (payload) => {
  try {
    const { data } = await api.post(AUTH_ENDPOINTS.LOGIN, payload);
    localStorage.setItem('token',data?.token)
    console.log(data)
  } catch (error) {
    console.log(error)
  }
};