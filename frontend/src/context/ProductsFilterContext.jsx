import { createContext, useContext, useState } from "react"

const ProductsFilterContext = createContext()

export const ProductsFilterProvider = ({ children }) => {
  const [query, setQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [color, setColor] = useState([])
  const [priceRange, setPriceRange] = useState(200)

  return (
    <ProductsFilterContext.Provider
      value={{
        query,
        setQuery,
        selectedCategory,
        setSelectedCategory,
        color,
        setColor,
        priceRange,
        setPriceRange,
      }}
    >
      {children}
    </ProductsFilterContext.Provider>
  )
}

export const useProductsFilter = () => useContext(ProductsFilterContext)
