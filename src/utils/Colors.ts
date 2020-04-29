import { config } from "dotenv";

config();

export default {
  hex: {
    default: process.env.DEFAULT_COLOR,
    success: "#82d972",
    error: "#d97272",
    warning: "#f8f254",
    unknown: "#aaaaaa",
    discord: "#7289d9",
    youtube: "#ff0000",
  }
}