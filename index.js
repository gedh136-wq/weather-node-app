const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();

const API_KEY = 'a497b376f1d15d74c2cf3981e49239e1'; 

app.use(express.static('public'));

// Route for City Search
app.get('/api/weather', async (req, res) => {
    try {
        const { city } = req.query;
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`);
        res.json(response.data);
    } catch (error) {
        res.status(404).json({ message: "City not found" });
    }
});

// Route for Auto-Location
app.get('/api/coord', async (req, res) => {
    try {
        const { lat, lon } = req.query;
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
        res.json(response.data);
    } catch (error) {
        res.status(400).json({ message: "Location error" });
    }
});

const PORT = 3005; // Moved to 3005 to avoid your previous error
app.listen(PORT, () => console.log(`🚀 Professional Server at: http://localhost:${PORT}`));