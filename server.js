const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "online",
    server: "Device Dashboard API"
  });
});

app.get("/api/news/list", (req, res) => {
  res.json({
    success: true,
    data: []
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server online:", PORT);
});
