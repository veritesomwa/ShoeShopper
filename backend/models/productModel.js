const mongoose = require("mongoose")
const Schema = mongoose.Schema

const productSchema = new Schema(
  {
    img: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    star: {
      type: Number,
      required: true,
    },
    reviews: {
      type: String,
      required: true,
    },
    prevPrice: {
      type: String,
      required: true,
    },
    newPrice: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    color: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
)

const Product = mongoose.model("shoe", productSchema)

module.exports = Product
