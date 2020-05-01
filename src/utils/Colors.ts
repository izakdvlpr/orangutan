import { config } from "dotenv";

config();

export default {
  hex: {
    default: process.env.DEFAULT_COLOR,
    success: "#22bb33",
    error: "#bb2124",
    warning: "#f0ad4e",
    unknown: "#aaaaaa",
    discord: "#7289d9",
    youtube: "#ff0000",
  }
}