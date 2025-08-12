const mongoose = require("mongoose")
const Product = require("../models/productModel")

const getProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 })
    res.status(200).json(products)
  } catch (error) {
    res.status(200).json({ error: error.message })
  }
}

module.exports = { getProducts }
