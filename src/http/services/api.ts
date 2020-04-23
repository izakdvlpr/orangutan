import axios from "axios";
import { config } from "dotenv";

config();

const api = axios.create({ baseURL: process.env.DISCORD_API });

export default api;