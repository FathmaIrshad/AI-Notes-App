import React from 'react'
import { MdOutlinePushPin } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";

const NoteCard = ({id,title,date,content,tags,onEditNote,onDeleteNote,onPinNote,isPinned}) => {
   const onClickPinNote=()=>{
    onPinNote(id)
   } 
    return (
    <div className="notes-container">
        <p className="text-secondary my-2 text-xl">{title}</p>
        <div className="flex flex-row justify-between">
            <p className="text-mediumText">{date}</p>
            <button className={`icons ${isPinned ? 'text-primary':'text-[#9BA3B1]' }`} onClick={onClickPinNote}><MdOutlinePushPin /></button>
        </div>
        <p className="darkerText line-clamp-1">{content}</p>
        <div className="flex flex-row justify-between">
            <div className="flex items-center gap-1 leading-tight flex-wrap">
                {tags.map((eachTag,index)=>
                    <p className="text-mediumText gap-1" key={`${eachTag}-${index}`}>{`#${eachTag}`}</p>)
                }
            </div>
            <div className="flex gap-2">
                <button className="icons hover:text-green-600" onClick={onEditNote}><MdEdit /></button>
                <button className="icons hover:text-red-600" onClick={onDeleteNote}><MdDelete /></button>
            </div>
        </div>
    </div>
    
  )
}

export default NoteCard