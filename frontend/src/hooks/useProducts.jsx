import { useState } from "react"

const useProducts = () => {
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(null)

  const getProducts = async () => {
    setIsLoading(true)
    setError(null)

    const res = await fetch("http://localhost:4000/api/products")
    const json = await res.json()

    if (!res.ok) {
      setIsLoading(false)
      setError(json.error)
    }
  }
  return <div>useProducts</div>
}

export default useProducts
