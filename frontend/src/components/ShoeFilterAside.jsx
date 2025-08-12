import { useState } from "react"
import { useProductsFilter } from "../context/ProductsFilterContext"

const ShoeFilterAside = () => {
  const {
    selectedCategory,
    setSelectedCategory,
    setQuery,
    color,
    setColor,
    priceRange,
    setPriceRange,
  } = useProductsFilter?.() || {}

  // Local state for color and price if not in context
  const [localColor, setLocalColor] = useState([])
  const [localPrice, setLocalPrice] = useState(200)

  // Handle category change
  const handleCategoryChange = (e) => {
    setSelectedCategory && setSelectedCategory(e.target.value)
  }

  // Handle color change
  const handleColorChange = (e) => {
    const value = e.target.value
    let updatedColors
    if (e.target.checked) {
      updatedColors = [...(color || localColor), value]
    } else {
      updatedColors = (color || localColor).filter((c) => c !== value)
    }
    if (setColor) setColor(updatedColors)
    else setLocalColor(updatedColors)
  }

  // Handle price change
  const handlePriceChange = (e) => {
    const value = parseFloat(e.target.value)
    if (setPriceRange) setPriceRange(value)
    else setLocalPrice(value)
  }

  // Handle apply (optional: could trigger a fetch or just filter in Products)
  const handleApply = () => {
    // If you want to trigger filtering immediately, you can do so here.
    // Otherwise, Products will react to context changes automatically.
  }

  return (
    <aside className="w-72 p-4 bg-base-100 shadow-md rounded-xl">
      <h2 className="text-xl font-bold mb-4">Filter Shoes</h2>

      {/* Category Filter */}
      <div className="form-control mb-4">
        <label className="label">
          <span className="label-text font-semibold">Category</span>
        </label>
        <select
          className="select select-bordered"
          value={selectedCategory || ""}
          onChange={handleCategoryChange}
        >
          <option value="">All</option>
          <option value="sneakers">Sneakers</option>
          <option value="flats">Flats</option>
          <option value="sandals">Sandals</option>
          <option value="heels">Heels</option>
        </select>
      </div>

      {/* Color Filter */}
      <div className="form-control mb-4">
        <label className="label">
          <span className="label-text font-semibold">Color</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          {["black", "white", "red", "green", "blue"].map((colorOption) => (
            <label key={colorOption} className="cursor-pointer">
              <input
                type="checkbox"
                className="checkbox checkbox-sm mr-2"
                value={colorOption}
                checked={(color || localColor).includes(colorOption)}
                onChange={handleColorChange}
              />
              <span className="capitalize">{colorOption}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="form-control mb-4">
        <label className="label">
          <span className="label-text font-semibold">Price Range</span>
        </label>
        <input
          type="range"
          min={50}
          max={200}
          step={0.01} // Allow floating point values
          className="range"
          value={priceRange || localPrice}
          onChange={handlePriceChange}
        />
        <div className="flex justify-between text-sm px-1">
          <span>$50.00</span>
          <span>${(priceRange || localPrice).toFixed(2)}</span>
        </div>
      </div>

      {/* Apply Button */}
    </aside>
  )
}

export default ShoeFilterAside
