const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 3001;

// 🔥 Proxy endpoint
app.get("/api/gold", async (req, res) => {
  try {
    const timestamp = new Date().toISOString();

    const url = `https://pegadaian.co.id/gold/prices/chart?timestamp=${encodeURIComponent(timestamp)}`;

    const response = await axios.get(url, {
      headers: {
        accept: "application/json",
        referer: "https://pegadaian.co.id/harga-emas"
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Failed to fetch gold data" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});