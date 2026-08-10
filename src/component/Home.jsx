/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
// import React from 'react'

import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom";
import {useDispatch, useSelector} from "react-redux"
import { addTopastes, updateTopastes } from "../redux/pasteSlice";
import { GoCopy } from "react-icons/go";
import { LuRefreshCcw } from "react-icons/lu";
import toast from "react-hot-toast";


const Home = () => {
  const [title,setTitle]=useState('');
  const [value,setValue]=useState('');
  const [searchParams,setSearchParams]=useSearchParams();
  const pasteId=searchParams.get("pasteId");
  const dispatch=useDispatch();
  const allData=useSelector((state)=> state.paste.pastes);

  useEffect(() => {
    if(pasteId){
      const paste=allData.find((p)=> p._id===pasteId);
      setTitle(paste.title);
      setValue(paste.content);
    }
  }, [pasteId])
  

 function handleClick(){
    const paste={
      title:title,
      content:value,
      _id:pasteId || Date.now().toString(34),
      createdAt:new Date().toISOString(),
    }
    const result = allData.some((pasteData) => {
  return (
    paste.title === pasteData.title &&
    paste.content === pasteData.content
  );
});

  if(result){
    toast.success("Your Data already exist");
  }


   else if(pasteId){
      // update
      
      if(title && value){
        dispatch(updateTopastes(paste));
      setTitle('');
      setValue('');
      setSearchParams({});
      }else if(title){
        toast.success("Write Your Content");
      }else if(value){
        toast.success("Write Your Title");
      }else{
        toast.success("Write Your Title & Content");
      }
      
    }else{
      // create 
      if(title && value){
        dispatch(addTopastes(paste));
      setTitle('');
      setValue('');
      setSearchParams({});
      }else if(title){
        toast.success("Write Your Content");
      }else if(value){
        toast.success("Write Your Title");
      }else{
        toast.success("Write Your Title & Content");
      }
       
    }
    // after pasting or updating clean titile and content
    
 }
 
 function handleRefresh(){
   setTitle('');
   setValue('');
 }
  
  return (
<div className="h-[92vh] w-full bg-white flex items-center flex-col justify-center gap-[2.5vw] ">
       
       <div className="w-[68vw] mt-3 gap-[1vw] h-2vw w-100vw flex items-center flex-row justify-center">
       <input type="text" 
          placeholder="Enter Title here"
          className="h-[2.7vw] text-black border text-[1.2vw] border-gray-300 rounded-sm w-[88%] p-1 outline-blue-300"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
    />
     <button className="text-[1.8vw] text-black font-light"><LuRefreshCcw onClick={handleRefresh}/></button>
    <button className=" h-[2.9vw] bg-blue-600 text-white p-[0.3vw] rounded text-[0.8vw]" onClick={handleClick}>
       {pasteId?"Update My paste":"Create Paste"}
    </button>

    </div>
    <div className="">
      
      <div className="h-[64.8vh] w-[68vw] border border-gray-300 relative">
        <div className="flex items-center justify-end mr-[1vw] ">
            <button className="text-[1.8vw] mt-[0.2vw] ">
               <GoCopy  onClick={()=> {navigator.clipboard.writeText(value)
                          toast.success("Content Copy")}} />
            </button>
             
        </div>
        
        <textarea type="text"
                placeholder="Write Your Content here"
                value={value}
                onChange={(e)=>setValue(e.target.value)}
                className="text-[1.2vw] h-[60.4vh] min-w-[68vw] border p-2 outline-0 border-gray-300
                absolute bottom-0"
                
       />
      </div>
    </div>
</div>
  )
}

export default Home