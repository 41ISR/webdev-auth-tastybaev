import axios from "axios";
import { useUserStore } from "../store/useUserStore";

const BASE_URL =
import.meta.env.VITE_API_URL || "https://api.kitek-pg.ru";

const apiInstance = axios.create({
    baseURL: BASE_URL + "/api/feedback",
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
    }
});

const registerUser = async (user) => {
    const res = await apiInstance.post("/auth/register", user);
    return res.data;
};

const loginUser = async (user) => {
    const res = await apiInstance.post("/auth/login", user);
    return res.data;
};

const getMessages = async (user) => {
    const res = await apiInstance.post("/messages")
    return res
}

const createMessages = async (message) => {
    const res = await apiInstance.post('/messages', message)
    return res
}

apiInstance.interceptors.request.use((config) => {
    const {session} = useUserStore.getState()
    if(session?.token) config.headers.Authorization =`Bearer ${session.token}`
    return config
})


export const api = {
    registerUser,
    loginUser,
    getMessages,
    createMessages
};

