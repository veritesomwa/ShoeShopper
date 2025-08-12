import { useProductsFilter } from "../context/ProductsFilterContext"
import Card from "../components/Card"
import { useState, useEffect } from "react"
import { FaCartPlus } from "react-icons/fa"
import "./Products.css"

const Products = () => {
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [products, setProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const { selectedCategory, query, color, priceRange } = useProductsFilter()

  useEffect(() => {
    const getProducts = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const res = await fetch("http://localhost:4000/api/products")
        const json = await res.json()
        if (!res.ok) {
          setIsLoading(false)
          setError(json.error)
        } else {
          setProducts(json)
          setIsLoading(false)
        }
      } catch (err) {
        setIsLoading(false)
        setError("Failed to fetch products")
      }
    }
    getProducts()
  }, [])

  // Filter by query
  let filteredProducts = products.filter(
    (product) =>
      product.title && product.title.toLowerCase().includes(query.toLowerCase())
  )

  // Filter by category
  if (selectedCategory) {
    filteredProducts = filteredProducts.filter(
      ({ category, color: prodColor, company, newPrice, title }) =>
        category === selectedCategory ||
        prodColor === selectedCategory ||
        company === selectedCategory ||
        newPrice === selectedCategory ||
        title === selectedCategory
    )
  }

  // Filter by color
  if (color && color.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      color.includes(product.color)
    )
  }

  // Filter by price
  if (priceRange) {
    filteredProducts = filteredProducts.filter(
      (product) => Number(product.newPrice) <= priceRange
    )
  }

  // Handle card click
  const handleCardClick = (product) => {
    setSelectedProduct(product)
    setShowModal(true)
  }

  // Handle modal close
  const handleCloseModal = () => {
    setShowModal(false)
    setSelectedProduct(null)
  }

  return (
    <div className="flex flex-wrap justify-around gap-2 mt-20 flex-1/2">
      {isLoading && <div>Loading...</div>}
      {error && <div className="text-red-500">{error}</div>}
      {filteredProducts.map((product) => (
        <div
          key={product._id || `${product.title}-${Math.random()}`}
          className="cursor-pointer"
          onClick={() => handleCardClick(product)}
        >
          <Card
            img={product.img}
            title={product.title}
            star={product.star}
            reviews={product.reviews}
            newPrice={product.newPrice}
            prevPrice={product.prevPrice}
          />
        </div>
      ))}

      {/* Modal */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center modal-overlay-blur">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
              onClick={handleCloseModal}
              aria-label="Close"
            >
              &times;
            </button>
            <div className="flex flex-col items-center">
              <img
                src={selectedProduct.img}
                alt={selectedProduct.title}
                className="w-48 h-48 object-contain mb-4"
              />
              <h2 className="text-2xl font-bold mb-2">
                {selectedProduct.title}
              </h2>
              <div className="flex items-center mb-2">
                <span className="text-yellow-400 mr-2">
                  {selectedProduct.star}★
                </span>
                <span className="text-gray-600">
                  ({selectedProduct.reviews} reviews)
                </span>
              </div>
              <div className="mb-2">
                <span className="text-lg font-semibold text-green-600">
                  ${selectedProduct.newPrice}
                </span>
                {selectedProduct.prevPrice && (
                  <span className="text-gray-400 line-through ml-2">
                    ${selectedProduct.prevPrice}
                  </span>
                )}
              </div>
              <div className="mb-4 text-gray-700">
                <span className="capitalize">
                  Color: {selectedProduct.color}
                </span>
                <br />
                <span className="capitalize">
                  Category: {selectedProduct.category}
                </span>
                <br />
                <span className="capitalize">
                  Company: {selectedProduct.company}
                </span>
              </div>
              <button className="btn btn-primary flex items-center gap-2">
                <FaCartPlus />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Products
