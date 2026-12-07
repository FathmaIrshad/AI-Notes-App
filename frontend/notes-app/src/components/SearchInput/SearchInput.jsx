import React from 'react'
import {useState} from 'react'
import { SlMagnifier } from "react-icons/sl";
import { IoMdClose } from "react-icons/io";

const SearchInput = ({value,onChange,handleSearch,onClearSearch}) => {
  
  return (
    <div className="w-1/4 bg-[#EFF3F9] text-tertiary rounded-xl flex justify-between items-center p-3">
        <input value={value} onChange={onChange}  placeholder="Search Notes" className="bg-[#EFF3F9] text-sm focus:outline-none"/>
        {value && <IoMdClose onClick={onClearSearch} className="text-[#9BA3B1]" />}
        <SlMagnifier className="text-[#9BA3B1] cursor-pointer" onClick={handleSearch}/>
    </div>
  )
}

export default SearchInput