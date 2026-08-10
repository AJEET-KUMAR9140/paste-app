// import React from 'react'
import { NavLink, useParams } from "react-router-dom";
import { useSelector} from "react-redux"
import { FaDeleteLeft } from "react-icons/fa6";


const ViewPaste = () => {
   const {id}=useParams();
   const allPaste=useSelector((state)=> state.paste.pastes);
   const paste=allPaste.filter((p)=> p._id==id)[0];
  return (
    <div className="h-[80vh]  w-full flex flex-col items-center justify-center gap-[1vw]">
       <div className="w-[58vw] flex flex-row items-center justify-center gap-[0.5vw]">
    <input type="text" 
          placeholder="Enter Title here"
          className="border rounded h-[4vh] w-[95%] p-1 border-gray-400 text-[1.8vw]"
          value={paste.title}
          disabled
          // onChange={(e)=>setTitle(e.target.value)}
    />
    <button className="border h-[4vh] p-[0.2vw] w-auto rounded bg-red-600 text-white border-gray-400">
       <NavLink to={'/paste'}><FaDeleteLeft/></NavLink>
      </button>
    {/* <button className="bg-black text-white rounded-sm text-sm p-1" onClick={handleClick}>
       {pasteId?"Update My paste":"Create Paste"}
    </button> */}

    </div>
    <div className="h-[50vh] w-[58vw]">
      <textarea type="text"
                placeholder="Enter Your Content"
                value={paste.content}
                // onChange={(e)=>setValue(e.target.value)}
                className="border h-full w-full rounded border-gray-400 p-1 text-[1.3vw]"
                
                disabled
       />
    </div>
</div>
  )
}

export default ViewPaste