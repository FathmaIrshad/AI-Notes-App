import React,{useState} from 'react'
import TagInput from '../../components/Input/TagInput';
import { IoMdClose } from "react-icons/io";
import axiosInstance from '../../utils/axiosinstance';
import { HiSparkles } from "react-icons/hi2";

const AddEditNotes = ({noteData,getAllNotes,type,onClose,showToastMessage}) => {
  const [title,setTitle]=useState(noteData?.title || "")
  const [content,setContent]=useState(noteData?.content || "")
  const [tags,setTags]=useState(noteData?.tags || [])
  const [error,setError]=useState("");

  const [isGeneratingTags, setIsGeneratingTags]=useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);

  //Add Notes
  const addNewNote=async()=>{
    try {
      const response=await axiosInstance.post("/add-note",
        {
            title:title,
            content:content,
            tags:tags
        }
      )
      if (response.data && response.data.note){
        showToastMessage("Note Added Successfully","add");
        getAllNotes();
        onClose();
      }
    }catch(error){
      if (error.response && error.response.data && error.response.data.message){
        setError(error.response.data.message)
      }else{
        setError("An unexpected error occured. Please try again");
      }
    }
  }

  //Edit Note
  const editNote=async(noteData)=>{
    const noteId=noteData?._id
    try {
      const response=await axiosInstance.put("/edit-note/"+noteId,
        {
            title:title,
            content:content,
            tags:tags
        }
      )
       console.log(response.data)
       if (response.data && response.data.foundNote){
        showToastMessage("Note Updated Successfully","edit");
        getAllNotes();
        onClose();
       
       }
    }catch(error){
      if (error.response && error.response.data && error.response.data.message){
        setError(error.response.data.message)
      }else{
        setError("An unexpected error occured. Please try again");
      }
    }
  }
  
  const onAddNoteSubmit=(e)=>{
    e.preventDefault()
    if (!title){
      setError("Please enter the title");
      return;
    }
    if (!content){
      setError("Please enter the content")
      return;
    }
    setError("");
    if (type==="edit"){
      editNote(noteData)
    }else{
      addNewNote()
    }
  }

  const handleAutoTags=async()=>{
    if (!title && !content){
      setError("Enter a title ore content first so AI can suggest tags");
      return;
    }
    setError("");
    setIsGeneratingTags(true);

    try{
      const response=await axiosInstance.post("/ai/generate-tags",{
        title,content
      })
      if (response.data?.tags){
        //Merge AI tags with existing tags without duplicates
          const cleanedTags = response.data.tags.map((t) =>
          t.replace(/^#/, "").trim().toLowerCase()
        );
        setTags((prev) => Array.from(new Set([...prev, ...cleanedTags])));      }
    }catch (err) {
      setError(err.response?.data?.message || "Could not generate tags right now");
    }finally{
      setIsGeneratingTags(false);
    }
  }

  // AI: Summarize Content
  const handleSummarize = async () => {
    if (!content.trim()) {
      setError("Write some content first to summarize");
      return;
    }

    setError("");
    setIsSummarizing(true);

    try {
      const response = await axiosInstance.post("/ai/summarize", {
        content,
      });

      if (response.data?.summary) {
        setContent(response.data.summary);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Could not summarize note right now");
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div>
      <form onSubmit={onAddNoteSubmit} className="flex flex-col justify-start items-start text-darkerText relative w-full">
        <button onClick={onClose} type="button" className="absolute right-5 top-3 z-50 hover:bg-slate-50">
          <IoMdClose />
        </button>
        <label className="text-xs  m-2">TITLE</label>
        <input value={title} onChange={(e)=>setTitle(e.target.value)} type="text" placeholder="Go To Gym At 5" className="m-2 text-2xl w-full p-2 focus:outline-none" />
        <div className="flex items-center justify-between mt-4 mb-1">
          <label className="text-xs  m-2">CONTENT</label>
          <button
              type="button"
              onClick={handleSummarize}
              disabled={isSummarizing}
              className="flex items-center gap-1 text-xs font-medium text-purple-600 bg-purple-50 hover:bg-purple-100 px-2.5 py-1 rounded-md transition-colors disabled:opacity-50"
            >
              <HiSparkles />
              {isSummarizing ? "Summarizing..." : "Summarize"}
            </button>
          </div>
        <textarea value={content} onChange={e=>setContent(e.target.value)} rows="9" placeholder="Content" className="m-2 text-base bg-[#F6F8FA] w-full p-3 focus:outline-none"></textarea>
        <label className="m-2 text-xs">TAGS</label>
        <button
          type="button"
          onClick={handleAutoTags}
          disabled={isGeneratingTags}
          className="flex items-center gap-1 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-md transition-colors disabled:opacity-50"
        >
          <HiSparkles />
          {isGeneratingTags ? "Generating..." : "Auto-Generate Tags"}
        </button>

        <TagInput tags={tags} setTags={setTags}/>
        {error && <p className="text-red-500 text-xs p-2">{error}</p>}
        <button type="submit" className="bg-primary w-full rounded m-2 text-white h-10">{type==='edit'?'UPDATE':'ADD'}</button>
      </form>
    </div>
  )
}

export default AddEditNotes