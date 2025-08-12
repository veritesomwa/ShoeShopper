import { useState } from "react"
import PasswordInput from "./PasswordInput"
import useAuthContext from "../hooks/useAuthContext"
import useRegister from "../hooks/useRegister"

const RegisterForm = () => {
  const [firstname, setFirstname] = useState("")
  const [lastname, setLastname] = useState("")
  const [email, setEmail] = useState("")
  const [phone_number, setPhoneNumber] = useState("")
  const [dob, setDob] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const { register, isLoading, error, setError } = useRegister()

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Perform registration logic here

    if (password != confirmPassword) {
      setError("Passwords do not match")
    } else {
      await register(firstname, lastname, email, phone_number, dob, password)
      //   setError(null)
    }
  }

  return (
    <form className="mt-20" onSubmit={handleSubmit}>
      <fieldset className="fieldset bg-base-500 border-base-300 rounded-box w-2xl border p-15">
        <div className="text-2xl">Register</div>
        <br />

        <label className="label">firstname</label>
        <input
          type="text"
          className="input w-[100%]"
          placeholder="First Name"
          onChange={(e) => setFirstname(e.target.value)}
          value={firstname}
        />
        <label className="label">lastname</label>
        <input
          type="text"
          className="input w-[100%]"
          placeholder="First Name"
          onChange={(e) => setLastname(e.target.value)}
          value={lastname}
        />
        <label className="label">Email</label>
        <input
          type="email"
          className="input w-[100%]"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />

        <label className="label">Phone Number</label>
        <input
          type="text"
          className="input w-[100%]"
          placeholder="Phone Number"
          onChange={(e) => setPhoneNumber(e.target.value)}
          value={phone_number}
        />
        <label className="label">Date of Birth</label>
        <input
          type="date"
          className="input w-[100%]"
          placeholder="Date of Birth"
          onChange={(e) => setDob(e.target.value)}
          value={dob}
        />
        <label className="label">Password</label>
        <PasswordInput
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label className="label">Confirm Password</label>
        <PasswordInput
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button className="btn btn-neutral mt-4">Register</button>
        <br />
        {error && (
          <div role="alert" className="alert alert-error text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 shrink-0 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-white">{error}</span>
          </div>
        )}
        <br />
      </fieldset>
    </form>
  )
}

export default RegisterForm
