import ShoeFilterAside from "../components/ShoeFilterAside"
import Products from "../Products/Products"
import Recommended from "../Recommended/Recommended"

const Home = () => {
  return (
    <>
      <div>
        <Recommended />
      </div>
      <div className="container mx-auto nax-w-4xl flex">
        <ShoeFilterAside />

        <Products />
      </div>
    </>
  )
}

export default Home
