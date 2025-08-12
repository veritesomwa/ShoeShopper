import "./Recommended.css"
import Button from "../components/Buttons"
import { useProductsFilter } from "../context/ProductsFilterContext"

const Recommended = () => {
  const { setSelectedCategory } = useProductsFilter()

  // Buttons Filter
  const handleClick = (e) => {
    setSelectedCategory(e.target.value)

    // Reset All Button
    const allButtons = document.querySelectorAll(".btn")
    allButtons.forEach((button) => button.classList.remove("btn-outline"))

    e.target.classList.toggle("btn-outline")
  }

  return (
    <>
      <div className="">
        <h2 className="recommended-title">
          <strong>Recommended</strong>
        </h2>
        <div className="recommended-flex p-2">
          <Button
            addActive="btn-outline"
            value=""
            onClickHandler={handleClick}
            title="All Products"
          />
          <Button value="Nike" onClickHandler={handleClick} title="Nike" />
          <Button value="Adidas" onClickHandler={handleClick} title="Adidas" />
          <Button value="Puma" onClickHandler={handleClick} title="Puma" />
          <Button value="Vans" onClickHandler={handleClick} title="Vans" />
        </div>
      </div>
    </>
  )
}

export default Recommended
