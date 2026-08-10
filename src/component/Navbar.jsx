// import React from 'react'


import { NavLink } from "react-router-dom"

const Navbar = () => {
  return (
    <div className="h-[9vh] w-full bg-gray-900 flex items-center justify-center  ">
    <div className=" flex gap-[2vw]">
         <NavLink className={({isActive})=> isActive?"text-blue-600 text-[2vw] ":"text-white text-[2vw] "} to={'/'}>HOME</NavLink>
         <NavLink to={'/paste'} className={({isActive})=> isActive?"text-blue-600 text-[2vw] ":"text-white text-[2vw]"}>PASTES</NavLink>
         
    </div>
    {/* <hr /> */}
    </div>
  )
}

export default Navbar