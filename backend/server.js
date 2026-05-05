console.log("🔥 CORRECT SERVER FILE RUNNING 🔥");

const express = require("express");
const cors = require("cors");

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// =================== MEMORY DB ===================
let users = [];
let notes = [];

// =================== DEBUG ===================
app.use((req, res, next) => {
    console.log("API HIT:", req.method, req.url);
    next();
});

// =================== AUTH ===================

// SIGNUP
app.post("/signup", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Missing fields" });
    }

    const userExists = users.find(u => u.email === email);
    if (userExists) {
        return res.status(400).json({ message: "User already exists" });
    }

    users.push({ email, password });

    res.json({ message: "Signup successful" });
});

// LOGIN
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    // ✅ Dummy token (frontend ke liye)
    const token = email + "_token";

    res.json({
        message: "Login successful",
        token:"dummy token"
    });
});

// =================== AUTH MIDDLEWARE ===================

const auth = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({ message: "No token" });
    }

    next();
};

// =================== NOTES ===================

// GET NOTES
app.get("/notes", auth, (req, res) => {
    res.json(notes);
});

// ADD NOTE
app.post("/notes", auth, (req, res) => {
    const { title, body } = req.body;

    const newNote = {
        _id: Date.now().toString(),
        title,
        body
    };

    notes.push(newNote);

    res.json({ message: "Note added" });
});

// app.post("/signup", (req, res) => {

//     console.log("🔥 SIGNUP HIT 🔥");   // 👈 YE LINE ADD KARO

//     const { email, password } = req.body;

//     const userExists = users.find(u => u.email === email);
//     if (userExists) {
//         return res.status(400).json({ message: "User already exists" });
//     }

//     users.push({ email, password });
//     res.json({ message: "Signup successful" });
// });

















// UPDATE NOTE
app.put("/notes/:id", auth, (req, res) => {
    const { id } = req.params;
    const { title, body } = req.body;

    notes = notes.map(note =>
        note._id === id ? { ...note, title, body } : note
    );

    res.json({ message: "Note updated" });
});

// DELETE NOTE
app.delete("/notes/:id", auth, (req, res) => {
    const { id } = req.params;

    notes = notes.filter(note => note._id !== id);

    res.json({ message: "Note deleted" });
});

// =================== SERVER ===================

app.listen(5000, () => {
    console.log("🚀 Server running on http://localhost:5000");
});
