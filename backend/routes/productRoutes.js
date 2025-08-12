const express = require("express")
const Router = express.Router()
const { getProducts } = require("../controllers/productController")

Router.get("/products", getProducts)

module.exports = Router
