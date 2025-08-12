import React from "react"
import { Link } from "react-router-dom"
import useAuthContext from "../hooks/useAuthContext"
import { AiOutlineUser } from "react-icons/ai"

const PreNav = () => {
  const { user } = useAuthContext()
  return (
    <div className="flex bg-[#191919] text-white p-1">
      <div className="flex-2/4 ml-20">
        <Link>
          <span>
            <AiOutlineUser className="float-left mr-2" />
            {user && user.email}
          </span>
        </Link>
      </div>
      <div className="flex-1/3">
        <Link>We sell shoes globaly. We are here to provide</Link>
      </div>
      {/* <div className="flex-1/3">
        <Link>lover</Link>
      </div> */}
    </div>
  )
}

export default PreNav
