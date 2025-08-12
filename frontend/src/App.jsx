import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Navbar from "./components/Navbar"
import About from "./pages/About"
import Contacts from "./pages/Contacts"
import Footer from "./components/Footer"
import Recommended from "./Recommended/Recommended"

import useAuthContext from "./hooks/useAuthContext"
import PreNav from "./components/PreNav"

const App = () => {
  const { user } = useAuthContext()
  return (
    <div className="App">
      <BrowserRouter>
        <PreNav />
        <Navbar />
        {/* <Recommended /> */}
        <div className="pages">
          <Routes>
            <Route
              path="/"
              element={user ? <Home /> : <Navigate to="/login" />}
            />
            <Route
              path="/login"
              element={!user ? <Login /> : <Navigate to="/" />}
            />
            <Route
              path="/register"
              element={!user ? <Register /> : <Navigate to="/" />}
            />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
        <br />
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
