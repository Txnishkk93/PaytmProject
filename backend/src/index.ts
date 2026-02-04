import express from 'express'
import jwt from 'jsonwebtoken'

const app = express()
const JWT_SECRET = '123123'


const users = []

app.use(express.json())


app.post("/signup", (req, res) => {
    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        })
    }

    const userExists = users.find(u => u.username === username && u.password === password)

    if (userExists) {
        return res.status(409).json({
            message: "User already exists"
        })
    }

    users.push({ username, password })

    res.status(201).json({
        message: "User signed up successfully"
    })
})

app.post("/signin", (req, res) => {
    const { username, password } = req.body

    const user = users.find(u => u.username === username && u.password === password)

    if (!user) {
        return res.status(400).json({
            message: "Invalid username or password"
        })
    }

    const token = jwt.sign({
        username,
        password
    }, JWT_SECRET)

    res.json({
        message:"Login successful",
        token: token
    })
})

app.listen(3000, () => {
    console.log("Server is running on PORT 3000")
})
