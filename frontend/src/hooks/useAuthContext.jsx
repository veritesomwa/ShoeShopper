import { AuthContext } from "../context/AuthContext"
import { useContext } from "react"

export const useAuthContext = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw Error("useAuthContent must be used inside a AuthContextProvider")
  }
  return context
}

export default useAuthContext
