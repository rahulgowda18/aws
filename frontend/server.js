const express = require("express");
const axios = require("axios");

const app = express();

// Update BACKEND_URL based on deployment
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000/api";

app.get("/", async (req, res) => {
    const response = await axios.get(BACKEND_URL);
    res.send(`<h1>${response.data.message}</h1>`);
});

app.listen(3000, () => {
    console.log("Frontend running on port 3000");
});
