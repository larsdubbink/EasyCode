const express = require("express");
const sqlite3 = require("sqlite3").verbose()
const cors = require("cors")
const session = require("express-session")
const fs = require("fs")
const bcrypt = require("bcrypt")

const db = new sqlite3.Database("./data/database.db")

const languages = JSON.parse(fs.readFileSync("./jsonFiles/languages.json"))

db.run(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email VARCHAR(255) UNIQUE,
        username VARCHAR(255) UNIQUE,
        password VARCHAR(255)
    )
`);

db.run(`
    CREATE TABLE IF NOT EXISTS user_languages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        language_id INTEGER NOT NULL,
        current_lesson INTEGER DEFAULT 1,
        xp INTEGER DEFAULT 0,
        UNIQUE(user_id, language_id)
    )
`);

db.run(`
    CREATE TABLE IF NOT EXISTS user_items (
    user_id INTEGER NOT NULL UNIQUE,
    gems INTEGER DEFAULT 0,
    streak_freeze INTEGER DEFAULT 0
    )
`)

db.run(`
    CREATE TABLE IF NOT EXISTS subscriptions (
    user_id INTEGER NOT NULL UNIQUE,
    plan TEXT NOT NULL DEFAULT 'free',
    expiration_date INTEGER DEFAULT 0
    )
`)

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(express.json())
app.use(session({
    secret: "tempKey",
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        maxAge: 1000 * 60 * 60 * 24
    }
}))

app.get("/", (req, res) => {
    res.send("backend working")
})

app.post("/register", async (req, res) => {
    const { email, username, password } = req.body

    const hashedPassword = await bcrypt.hash(password, 10)

    db.run(
        "INSERT INTO users (email, username, password) VALUES (?, ?, ?)",
        [email, username, hashedPassword],
        (err) => {
            if (err) {
                console.log(err)

                res.json({
                    success: false
                })

                return
            }
            
            res.json({
                success: true
            })
        }
    )
})

app.post("/login", (req, res) => {
    const { username, password } = req.body

    db.get(
        "SELECT * FROM users WHERE username = ?",
        [username],
        async (err, user) => {
            if (err) {
                res.json({ success: false })
                return
            }

            if (!user) {
                res.json({
                    success: false,
                    message: "User not found!"
                })

                return
            }

            const match = await bcrypt.compare(password, user.password)

            if (!match) {
                res.json({
                    success: false,
                    message: "Wrong username or password!"
                })

                return
            }

            req.session.user = {
                id: user.id,
                username: user.username
            }

            res.json({
                success: true,
                message: "Login successful"
            })
        }
    )
})

app.post("/logout", (req, res) => {
    req.session.destroy(() => {
        res.json({
            success: true
        })
    })
})

app.post("/me", (req, res) => {
    if (!req.session.user) {
        res.json({
            loggedIn: false
        })
        return
    }

    res.json({
        loggedIn: true,
        user: req.session.user,
        userId: req.session.user.id
    })
})

app.get("/languages", (req, res) => {
    res.json(languages)
})

app.get("/getuserlanguages/", (req, res) => {
    let userID = req.session.user.id

    if (!userID) {
        return res.json({ success: false, message: "Not logged in"})
    }

    db.all(
        "SELECT * FROM user_languages WHERE user_id = ?",
        [userID],
        (err, rows) => {
            if (err) {
                console.log(err)

                res.json({
                    success: false
                })

                return
            }

            const fullLanguages = rows.map((row) => {
                return languages.find(
                    (lang) => lang.id === row.language_id
                )
            })

            res.json(fullLanguages)
        }
    )
})

app.post("/addlanguage", (req, res) => {
    const { language_id } = req.body
    console.log(req.body);

    db.run(
        "INSERT INTO user_languages (language_id, user_id) VALUES (?, ?)",
        [language_id, req.session.user.id],
        (err) => {
            if (err) {
                console.log(err)

                res.json({
                    success: false
                })

                return
            }
            
            res.json({
                success: true
            })
        }
    )
})

app.get("/admin/stats", (req, res) => {
    const userAmount = db.get(
        `SELECT (SELECT COUNT(*) FROM users WHERE id NOT IN (1,2)) as totalUsers,
        (SELECT COUNT(*) FROM subscriptions WHERE plan != 'free' AND expiration_date > strftime('%s', 'now')) as totalPremiumUsers`,
        [],
        (err, row) => {
            if (err) {
                console.log(err)
                return
            }

            res.json({
                "total_users": row.totalUsers,
                "total_premium_users": row.totalPremiumUsers
            })
        }
    )
})

app.get("/debug/subscriptions-schema", (req, res) => {
    db.all("PRAGMA table_info(subscriptions)", [], (err, rows) => {
        if (err) {
            console.log(err)
            return res.sendStatus(500)
        }

        res.json(rows)
    })
})

app.listen(3000, () => {
    console.log("backend running on port 3000")
})