import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.jsx"
import { AuthContextProvider } from "./context/AuthContext.jsx"
import { ProductsFilterProvider } from "./context/ProductsFilterContext.jsx"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProductsFilterProvider>
      <AuthContextProvider>
        <App />
      </AuthContextProvider>
    </ProductsFilterProvider>
  </StrictMode>
)
