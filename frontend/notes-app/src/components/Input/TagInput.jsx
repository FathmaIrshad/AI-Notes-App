import React,{useState} from 'react'
import { FaPlus } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";

const TagInput = ({tags,setTags}) => {
    const [inputAddTag,setinputAddTag]=useState("")
    const onChangeTag=(e)=>{
        setinputAddTag(e.target.value)
    }
    const onAddNewTag=()=>{
        if (inputAddTag!=""){
            setTags([...tags,inputAddTag.trim()])}
        setinputAddTag("")
    }
    const onPressKeyDown=(e)=>{
        if (e.key==="Enter"){
             e.preventDefault(); 
            onAddNewTag()
        }
    }
    const handleRemoveTag=(eachTag)=>{
        setTags(tags.filter((tag)=>tag!==eachTag))
    }
    
  return (
    <div>
        <div>
            
            <ul>
            {tags && tags.map((eachTag,index)=>{
                return (
                <li key={index} className="min-w-10 flex justify-start items-center gap-2">
                    <span># {eachTag}</span>
                    <button type="button" onClick={()=>{handleRemoveTag(eachTag)}}><IoMdClose /></button>
                </li>
            )})}
            </ul>
        </div>
        <div className-="flex gap-2">
            <input value={inputAddTag} onChange={onChangeTag} onKeyDown={onPressKeyDown} type="text" placeholder="Add tags" className="m-2 text-base border-2 border-solid border-tertiary p-2 focus:outline-none" />
            <button type="button" onClick={onAddNewTag} className="border-2 border-solid border-primary rounded text-primary hover:bg-primary hover:text-white"><FaPlus /></button>
        </div>
    </div>
    
  )
}

export default TagInput