require("dotenv").config()
const express = require("express")
const userRoutes = require("./routes/userRoutes")
const productRoutes = require("./routes/productRoutes")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

// Middleware
app.use((req, res, next) => {
  return next()
})
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
)
app.use(express.json())
app.use("/api/user/", userRoutes)
app.use("/api/", productRoutes)

// Database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () =>
      console.log(`Listening at localhost port ${process.env.PORT}`)
    )
  })
  .catch((err) => {
    console.log(err)
  })
