import { create } from "axios";
import { api } from "../api/api";

export const  useMessageStore = create((set) => ({
    message: [],
    getMessages: async () => {
        const res = await api.getMessages
        set ({messgaes: res.data})
    }
}))