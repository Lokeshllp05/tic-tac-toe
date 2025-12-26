const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // Serve static files

// MongoDB Connection
// URI with encoded password (@ -> %40) and database name 'tic-tac-toe'
const uri = "mongodb+srv://lokeshllp123_db_user:hiya%40143@cluster0.tehtsxy.mongodb.net/tic-tac-toe?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(uri)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch(err => console.error('MongoDB connection error:', err));

// Game Schema
const gameSchema = new mongoose.Schema({
    playerX: String,
    playerO: String,
    winner: String,
    date: { type: Date, default: Date.now }
});

const Game = mongoose.model('Game', gameSchema);

// API Routes
app.post('/api/games', async (req, res) => {
    try {
        const newGame = new Game(req.body);
        const savedGame = await newGame.save();
        res.status(201).json(savedGame);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/games', async (req, res) => {
    try {
        const games = await Game.find().sort({ date: -1 });
        res.status(200).json(games);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
