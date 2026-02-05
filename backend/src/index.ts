import express from 'express'
import jwt from 'jsonwebtoken'
import cors from "cors";



const app = express()
app.use(cors({
  origin: "http://localhost:8080",  
  credentials: true
}));

const users: User[] = []
const transactions: Transaction[] = []
app.use(express.json())

let userIdCounter = 1   

type User = {
    id: number
    username: string
    password: string
    balance: number
    token?: string
    amount?: number
}

type Transaction = {
    userId: number
    type: "debit" | "credit"
    amount: number
    from?: number | "bank"
    to?: number
    date: string | number
}

const JWT_SECRET = "123123"

function authMiddleware(req: any, res: any, next: any) {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({ message: "Token missing" })
    }

    const token = authHeader.split(" ")[1]

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as { userId: number }
        req.userId = decoded.userId
        next()
    } catch {
        return res.status(401).json({ message: "Invalid token" })
    }
}

app.post("/api/v1/signup", (req, res) => {
    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" })
    }

    const userExists = users.find(u => u.username === username)
    if (userExists) {
        return res.status(409).json({ message: "User already exists" })
    }

    users.push({
        id: userIdCounter++,
        username,
        password,
        balance: 1000
    })

    res.status(201).json({ message: "User signed up successfully" })
})

app.post("/api/v1/signin", (req, res) => {
    const { username, password } = req.body

    const user = users.find(u => u.username === username && u.password === password)

    if (!user) {
        return res.status(400).json({
            message: "Invalid username or password"
        })
    }

    const token = jwt.sign(
        { userId: user.id },
        JWT_SECRET
    )

    res.json({
        message: "Login successful",
        token
    })
})

app.get("/api/v1/user/profile", authMiddleware, (req: any, res) => {
    const user = users.find(u => u.id === req.userId)

    if (!user) {
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    res.status(200).json({
        id: user.id,
        username: user.username,
        balance: user.balance
    })
})

app.get("/api/v1/balance", authMiddleware, (req: any, res) => {
    const user = users.find(u => u.id === req.userId)
    res.json({
        balance: user?.balance
    })
})

app.post("/api/v1/transfer", authMiddleware, (req: any, res) => {
    const { toUserId, amount } = req.body

    if (!amount || !toUserId || amount <= 0) {
        return res.status(400).json({
            message: "Invalid input"
        })
    }

    const sender = users.find(u => u.id === req.userId)
    const receiver = users.find(u => u.id === toUserId)

    if (!sender) {
        return res.status(404).json({
            message: "Sender is not found"
        })
    }

    if (!receiver) {
        return res.status(404).json({
            message: "Receiver is not found"
        })
    }

    if (sender.balance < amount) {
        return res.status(400).json({
            message: "Insufficient balance"
        })
    }

    sender.balance -= amount
    receiver.balance += amount

    transactions.push({
        userId: sender.id,
        type: "debit",
        amount,
        to: receiver.id,
        date: new Date().toISOString().split("T")[0]!
    })

    transactions.push({
        userId: receiver.id,
        type: "credit",
        amount,
        from: sender.id,
        date: new Date().toISOString().split("T")[0]!
    })

    res.status(200).json({
        message: "Transfer successful"
    })
})

app.get("/api/v1/transactions", authMiddleware, (req: any, res) => {
    const userTransactions = transactions.filter(
        t => t.userId === req.userId
    )

    res.status(200).json(userTransactions)
})

app.listen(3000, () => {
    console.log("Server is running on PORT 3000")
})
