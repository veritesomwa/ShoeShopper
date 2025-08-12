import { Link } from "react-router-dom"
import useAuthContext from "../hooks/useAuthContext"
import useLogout from "../hooks/useLogout"
import { useProductsFilter } from "../context/ProductsFilterContext"
import CartDrop from "./CartDrop"
import some from "../assets/images/logo.png"

const Navbar = () => {
  const { user } = useAuthContext()
  const { logout } = useLogout()
  const { query, setQuery } = useProductsFilter()

  const goLogout = () => {
    logout()
  }

  const handleSearchChange = (e) => {
    setQuery(e.target.value)
  }

  return (
    <div className="navbar bg-base-200 h-20 shadow-sm ">
      <div className="container mx-auto flex items-center justify-between">
        <div className="text-2xl font-bold  btn-ghost normal-case px-2">
          <Link to="/" className="">
            <img src={some} width={130} alt="SHOELALA" />
          </Link>
        </div>
        <div className="flex gap-2">
          <Link to="/" className="btn btn-ghost text-l">
            Home
          </Link>
          <Link to="/contacts" className="btn btn-ghost text-l">
            Contacts
          </Link>
          <Link to="/about" className="btn btn-ghost text-l">
            About
          </Link>
        </div>
        {!user && (
          <div className="flex gap-2">
            <ul className="menu menu-horizontal px-1">
              <Link to="/login">
                <button className="btn mr-2">Login</button>
              </Link>
              <Link to="/register">
                <button className="btn mr-2">Register</button>
              </Link>
            </ul>
          </div>
        )}
        {user && (
          <div className="flex items-center gap-2">
            <CartDrop />
            <input
              type="text"
              placeholder="Search"
              className="input input-bordered w-24 md:w-auto"
              value={query}
              onChange={handleSearchChange}
            />
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full">
                  <img
                    alt="Tailwind CSS Navbar component"
                    src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <a className="justify-between">
                    Profile
                    <span className="badge">{user.firstname}</span>
                  </a>
                </li>
                <li>
                  <a>Settings</a>
                </li>
                <li onClick={goLogout}>
                  <a>Logout</a>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar
