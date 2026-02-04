import express from 'express';
import jwt from 'jsonwebtoken';
const JWT_SECRET = '123123';
const app = express();
app.use(express.json());
app.post("/signup", (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }
    res.status(201).json({
        message: "User signed up successfully"
    });
});
app.post("/signin", (req, res) => {
    const { username, password } = req.body;
    const users = { username, password };
    if (!users) {
        return res.status(400).json({
            message: "User is not exists"
        });
    }
    const token = jwt.sign({
        username: username,
        password: password
    }, JWT_SECRET);
    res.status(200).json({
        token: token
    });
});
app.listen(3000, () => {
    console.log("Server is running on PORT 3000");
});
//# sourceMappingURL=index.js.map