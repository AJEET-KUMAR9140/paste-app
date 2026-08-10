// import React from 'react'

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { FiEdit3 } from "react-icons/fi";
import { GrView } from "react-icons/gr";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineContentCopy } from "react-icons/md";
import { FaRegShareSquare } from "react-icons/fa";


const AllPaste = () => {
  const [searchItem,setSearchItem]=useState('');
  const [searchUrl,setSearchUrl]=useState('');

  // kisi bhi state ka data useSelector se nikal sakte ho
  const pastes=useSelector((state)=> state.paste.pastes);
  const dispatch=useDispatch();

  // filter all data which is matched given input section
  const filterData=pastes.filter(
    (paste)=> paste.title.toLowerCase().includes(searchItem.toLowerCase())
  )

  // all function wrote there
  function handleDelete(pasteId){
    dispatch(removeFromPastes(pasteId))
  }

  const handleShare =(paste) => {
  const url = `${window.location.origin}/paste/${(paste._id)}`;
    setSearchUrl(url);
    console.log(searchUrl);
    
  
};


  return (
    <div className="h-auto flex flex-col items-center justify-center">
    <div className="  relative">
      {searchUrl && (
                    <div className=" h-[10vh] w-[28vw] border border-gray-400 rounded bg-amber-50 flex items-center justify-center  gap-[2vw] fixed right-0 top-0">
                            <input
                              type="text"
                              value={searchUrl}
                              readOnly
                              className="h-[5vh] w-[20vw] text-[1.3vw] border  bg-white text-black border-gray-600 p-1 outline-0 rounded ml-[1vw]"
                            />

                            <button className="text-black" onClick={()=> {navigator.clipboard.writeText(searchUrl);
                                            toast.success("Content Copy")
                                            setSearchUrl('');
                                          }
                                          }>
                              <MdOutlineContentCopy className="text-[1.4vw]"/>
                            </button>
                          </div>
                        )}
    </div>
    <div className="h-auto w-[70vw] flex flex-col items-center justify-center">
         <input 
            className=" rounded w-[70%] p-[0.5vw] text-[1.2vw] border outline-blue-400 border-gray-300
            mt-4"
            type="text" 
            placeholder="Search Title"
            value={searchItem}
            onChange={(e)=> setSearchItem(e.target.value)}
         />
         <div className="border border-gray-400 w-[70%] mt-[1.2vw] flex items-center flex-col justify-center pb-[2vw]">
          <h1 className="ml-[1vw] text-[1.5vw] font-bold">All Paste</h1>
          
         <div className=" h-auto w-[60vw] flex flex-col justify-center items-center gap-2">
             {
               filterData.length>0 && 
               filterData.map(
                 (paste)=>{
                   return (
                      <div className="border w-[70%] h-auto flex flex-row items-center justify-between" key={paste?._id}>

                        
                        
                       <div className="mb-2 h-auto w-[50%] flex flex-col items-center justify-center">
                        <h2 className="font-bold text-[1.5vw]">{paste.title.toUpperCase()}</h2>
                        <h6 className="ml-[0.8vw] text-[0.9vw]">{paste.content}</h6>
                       </div> 
                       <div className="h-auto w-[15vw] flex flex-col">
                       <div className=" flex flex-row pt-[1vw] gap-[0.3vw]">
                        <button className="border rounded  mb-1 text-[1vw] p-[0.6vw]">
                          <a href={`/?pasteId=${paste?._id}`}>
                          <FiEdit3/>
                          </a>
                        </button>
                        <button className="border rounded mb-1 text-[1vw] p-[0.6vw]" >
                          <a href={`/paste/${paste?._id}`}><GrView/></a>
                        </button>
                        <button className="border text-[1vw] p-[0.6vw] rounded mb-1"
                        onClick={()=>handleDelete(paste?._id)}
                        
                        ><RiDeleteBin6Line/></button>
                        <button className="border  rounded mb-1 text-[1vw] p-[0.6vw]"
                        onClick={()=> {navigator.clipboard.writeText(paste?.content)
                          toast.success("Content Copy")
                        }
                        }
                        
                        ><MdOutlineContentCopy/></button>
                        <button className="border rounded mb-1 text-[1vw] p-[0.6vw]"
                          onClick={() => handleShare(paste)}
                        ><FaRegShareSquare/></button>
                       </div>
                       <div className="text-[1.2vw]">
                           {new Date(paste.createdAt).toLocaleString("en-IN")}
                       </div>
                       </div>
                      </div>
                   )
                 }
               )
             }
         </div>
         </div>
    </div>
    </div>
  )
}

export default AllPaste