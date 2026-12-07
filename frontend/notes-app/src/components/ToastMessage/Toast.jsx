import React from 'react'
import {LuCheck} from "react-icons/lu";
import {MdDeleteOutline} from 'react-icons/md';
import {useEffect} from 'react';
          
const Toast = ({isShown, message, type,onClose}) => {
    useEffect(()=>{   //Runs the code inside right after your toast component renders onto the screen.
        if (!isShown) return;
        const timeoutId=setTimeout(()=>{    //setTimeout starts a countdown timer for 2 sec
            onClose();
        },2000);
        return ()=>{
            clearTimeout(timeoutId);
        };
    },[isShown,onClose])        //The [onClose] at the end is the dependency array. It tells React to re-run this effect only if the onClose function changes.

  return (
    <div>
        <div className={`${isShown ? "opacity-100" : "opacity-0"} absolute top-[100px] right-6  bg-white transition-all flex justify-center items-center gap-3 py-2 px-4 border-[2px] border-gray-300 border-l-[5px] shadow-lg rounded ${type==='delete'?"border-l-red-500":"border-l-green-500" } `}>
            <div className={`w-10 h-10 flex items justify-center items-center rounded-full ${type==="delete"?"bg-red-50":"bg-green-50"}  `}>
                {type==="delete"?
                (<MdDeleteOutline className="text-xl text-red-500 stroke-[3]" />)
                :
                (<LuCheck className="text-green-500 text-xl stroke-[3]"/>)}
            </div>
            <p>{message}</p>
        </div>
    </div>
  )
}

export default Toast