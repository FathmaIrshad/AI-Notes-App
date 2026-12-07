import React,{useState} from 'react';
import { FaRegEye,FaEyeSlash } from "react-icons/fa6";

const PasswordInput = ({value,onChange,onBlur}) => {
    const [isshowPassword,setshowPassword]=useState(false)
    const toggleshowPassword=()=>{
        setshowPassword(!isshowPassword)
    }
    
  return (
    <div className="w-9/10 flex justify-between border border-[#EAEAEA] rounded-md p-3 m-3">
        <input type={isshowPassword?"text":"password"} placeholder='Password' value={value} onChange={onChange} onBlur={onBlur}/>
        <button onClick={toggleshowPassword} className="text-primary">{isshowPassword?<FaRegEye />:<FaEyeSlash />}</button>
    </div>
    
  )
}

export default PasswordInput