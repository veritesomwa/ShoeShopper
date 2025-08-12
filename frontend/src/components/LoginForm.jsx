import { useState } from "react"
import PasswordInput from "./PasswordInput"
import useLogin from "../hooks/useLogin"

const LoginForm = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { login, isLoading, error, setError } = useLogin()

  const handleSubmit = async (e) => {
    e.preventDefault()

    await login(email, password)
  }
  return (
    <form className="mt-20" onSubmit={handleSubmit}>
      <fieldset className="fieldset bg-base-500 border-base-300 rounded-box w-2xl border p-15">
        <div className="text-2xl">Login</div>
        <br />

        <label className="label">Email</label>
        <input
          type="text"
          className="input w-[100%]"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />

        <label className="label">Password</label>
        <PasswordInput
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />

        <button
          type="submit"
          required={isLoading}
          className="btn btn-neutral mt-4"
        >
          Login
        </button>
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

export default LoginForm
