import axios from "axios";

const api = axios.create({ baseURL: process.env.DISCORD_API });

export default api;