const express = require("express")
const Router = express.Router()
const { Login, Register } = require("../controllers/userController")
const requireAuth = require("../middleware/requireAuth")

// middleware
// Router.use(requireAuth)

// login
Router.post("/login", Login)

// register
Router.post("/register", Register)

module.exports = Router
