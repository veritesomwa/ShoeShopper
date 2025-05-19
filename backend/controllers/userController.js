const User = require("../models/userModel")
const jwt = require("jsonwebtoken")

// create token method
const createToken = (_id) => {
  return jwt.sign({ _id }, process.env.SECRET, { expiresIn: "3d" })
}

// Login
const Login = async (req, res) => {
  const { email, password } = req.body

  try {
    const user = await User.login(email, password)

    // create a token
    const token = createToken(user._id)
    res.status(200).json({ email, token })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

// Register
const Register = async (req, res) => {
  const { firstname, lastname, dob, email, phone_number, password } = req.body

  try {
    const user = await User.register(
      firstname,
      lastname,
      email,
      phone_number,
      dob,
      password
    )
    // create a token
    const token = createToken(user._id)
    res.status(200).json({ email, token })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

module.exports = { Login, Register }
