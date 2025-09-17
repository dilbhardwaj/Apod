import express from "express";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const NASA_KEY = "IsoLVHgL5OSJEKHikocV4XkFsVaGYg490Cfg9SYC";
const NASA_API = "https://api.nasa.gov/planetary/apod";

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const { data } = await axios.get(NASA_API, {
      params: { api_key: NASA_KEY, date: today }
    });
    res.render("index",{apod:data});
  } catch (err) {
    console.error("❌ NASA API Error:", err.response?.data || err.message);
    res.status(500).json({ error: "Failed to fetch APOD" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});