const express = require("express");
const cors = require("cors");
const session = require('express-session');
const { config } = require("./config");
const { usersRouter } = require("./users/router");

const app = express();

app.use(cors({
    origin: config.CLIENT_URL,
    methods: ["GET", "POST", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
}));
app.use(express.json());
app.use(session({
    secret: config.SESSION_SECRET,
    cookie: (req) => {
        return {
            httpOnly: true,
            secure: req.secure || false,
            maxAge: 600000, // 600 секунд
        }
    },
    resave: false,
    saveUninitialized: false,
}));

app.use(
    "/api/users", usersRouter,
);

app.listen(config.SERVER_PORT, config.SERVER_HOST, () => {
    console.log(`HTTP server successfully started on ${config.SERVER_HOST}:${config.SERVER_PORT}`)
});
