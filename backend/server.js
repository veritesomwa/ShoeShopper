require("dotenv").config()
const express = require("express")
const userRoutes = require("./routes/userRoutes")
const mongoose = require("mongoose")

const app = express()

// Middleware
app.use((req, res, next) => {
  return next()
})

app.use(express.json())
app.use("/api/user/", userRoutes)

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
