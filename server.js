// server.js
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// ❌ No CORS route
app.get('/nocors', (req, res) => {
    res.json({ message: "Hello from the server (no CORS)!" });
});

// ✅ With CORS route
app.use(
    cors({
        origin: 'http://127.0.0.1:5500', // allow only this origin
    })
);

app.get('/data', (req, res) => {
    res.json({ message: "Hello from the server (with CORS)!" });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});
