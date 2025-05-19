const mongoose = require("mongoose")
const Schema = mongoose.Schema
const bcrypt = require("bcrypt")
const validator = require("validator")

const userSchema = new Schema(
  {
    firstname: {
      type: String,
      required: true,
    },
    lastname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone_number: {
      type: String,
      required: true,
    },
    dob: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
)

// Static methods

userSchema.statics.register = async function (
  firstname,
  lastname,
  email,
  phone_number,
  dob,
  password
) {
  // validation
  if (!email || !password || !firstname || !lastname || !dob || !phone_number) {
    throw Error("All fields are required!")
  }

  // firstname and lastname validation
  if (!validator.isAlpha(firstname) || !validator.isAlpha(lastname)) {
    throw Error("Invalid Name format ")
  }

  //   Email validation
  if (!validator.isEmail(email)) {
    throw Error("Not a valid email")
  }

  // Strong Password
  if (!validator.isStrongPassword(password)) {
    throw Error("Password not strong enough")
  }

  // phone number valiadion
  if (!validator.isMobilePhone(phone_number, "any", { strictMode: false })) {
    throw Error("Not a valid phone number")
  }
  //   Date of birth validation
  //   if (!validator.isDate(dob)) {
  //     throw Error("Not a valid date of birth")
  //   }

  //   Check email if it exists
  const exists = await this.findOne({ email })

  if (exists) {
    throw Error("Email already in use")
  }

  const salt = await bcrypt.genSalt(10)
  const hash = await bcrypt.hash(password, salt)

  const user = await this.create({
    firstname,
    lastname,
    email,
    phone_number,
    dob,
    password: hash,
  })
  return user
}

// Login
userSchema.statics.login = async function (email, password) {
  // validation
  if (!email || !password) {
    throw Error("All fields are required!")
  }
  //   Check user if it exists
  const user = await this.findOne({ email })

  if (!user) {
    throw Error("Incorrect email")
  }

  const match = await bcrypt.compare(password, user.password)

  if (match) {
    return user
  } else {
    throw Error("Incorrect password")
  }
}

// Model
module.exports = mongoose.model("user", userSchema)
