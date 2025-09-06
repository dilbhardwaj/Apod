import axios from "https://cdn.jsdelivr.net/npm/axios@1.7.2/dist/esm/axios.min.js";

const media = document.getElementById("media");

async function loadAPOD() {
  try {
    const { data } = await axios.get("/api/apod");

    media.innerHTML = `<img src="${data.url}" alt="NASA APOD" style="max-width:100%;">`;

  } catch (err) {
    console.error(err);
    media.textContent = "Error loading image";
  }
}

loadAPOD();
