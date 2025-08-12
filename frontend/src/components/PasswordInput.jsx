import { useState } from "react"
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa"

const PasswordInput = ({ placeholder, value, onChange }) => {
  const [ptype, setPType] = useState("password")

  const showHidePassword = () => {
    if (ptype === "password") {
      setPType("text")
    }
    if (ptype === "text") {
      setPType("password")
    }
  }
  return (
    <div className="join">
      <input
        type={ptype}
        className="input w-[100%] join-item"
        placeholder={placeholder}
        onChange={onChange}
        value={value}
      />
      <button
        type="button"
        onClick={showHidePassword}
        className="btn join-item rounded-r-1xl"
      >
        {ptype == "password" ? <FaRegEyeSlash /> : <FaRegEye />}
      </button>
    </div>
  )
}

export default PasswordInput
