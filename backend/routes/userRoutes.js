const express = require("express")
const Router = express.Router()
const { Login, Register } = require("../controllers/userController")

// login
Router.post("/login", Login)

// register
Router.post("/register", Register)

module.exports = Router
