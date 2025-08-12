import { useState } from "react"
import useAuthContext from "./useAuthContext"

const useRegister = () => {
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(null)
  const { dispatch } = useAuthContext()

  const register = async (
    firstname,
    lastname,
    email,
    phone_number,
    dob,
    password
  ) => {
    setIsLoading(true)
    setError(null)

    const res = await fetch("http://localhost:4000/api/user/register", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({
        firstname,
        lastname,
        email,
        phone_number,
        dob,
        password,
      }),
    })
    const json = await res.json()

    if (!res.ok) {
      setIsLoading(false)
      setError(json.error)
    }

    if (res.ok) {
      // save the user to the local storage
      console.log(json)
      localStorage.setItem("user", JSON.stringify(json))

      //   update the auth context
      dispatch({ type: "LOGIN", payload: json })
      setIsLoading(false)
    }
  }
  return { register, isLoading, error, setError }
}

export default useRegister
