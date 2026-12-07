import {useState,useEffect} from 'react'
import Navbar from '../../components/Navbar/Navbar'
import NoteCard from '../../components/Cards/NoteCard';
import { MdAdd } from "react-icons/md";
import AddEditNotes from './AddEditNotes';
import Modal from 'react-modal';
import {useNavigate} from 'react-router-dom';
import axiosInstance from '../../utils/axiosinstance';
import Toast from '../../components/ToastMessage/Toast';
import EmptyCard from '../../components/EmptyCard/EmptyCard'

const Home=()=>{
    const navigate=useNavigate();
    const [allNotes,setAllNotes]=useState([])
    const [openAddEditModal, setOpenAddEditModal]=useState({
        isShown:false,
        type:"add",
        data:null
    });
    const [showToastMsg,setShowToastMsg]=useState({
        isShown:false,
        message:"",
        type:"add",

    })
    const [userInfo, setUserInfo]=useState(null);
    const [isPinned,setisPinned]=useState(false) 
    const [isSearch,setIsSearch]=useState(false);

    const onPinNote=async(id)=>{
        const matchingNote=allNotes.find((eachNote)=>(eachNote._id===id))
        try {
            const response=await axiosInstance.put("/update-note-pinned/"+id,
            {   
                isPinned:!matchingNote.isPinned
            }
            )
            console.log("the pinned note: ",response.data)
            if (response.data && response.data.foundNote){
                showToastMessage(!matchingNote.isPinned?"Note Pinned":"Note Unpinned","edit");
                getAllNotes();           
            }
        }catch(error){
            console.log(error);
        }
    }
        // setAllNotes((prevNotes)=>prevNotes.map((eachNote)=>(
        //     (eachNote._id===id)?{
        //         ...eachNote,isPinned:!eachNote.isPinned
        //     }
        //     :
        //     eachNote
        // )))       
    
    const showToastMessage=(message,type)=>{
        setShowToastMsg({
            isShown:true,
            message,
            type
        })
    }
    const handleCloseToast=()=>{
        setShowToastMsg((prevToastMsg)=>({...prevToastMsg,isShown:false}))
    }
    const onEditNote=(noteDetails)=>{
        setOpenAddEditModal({isShown:true,data:noteDetails,type:"edit"});
    }
    const onDeleteNote=async(eachNote)=>{
        const noteId=eachNote._id
        try{
            const response=await axiosInstance.delete("/delete-note/"+noteId);
            console.log("the deleted note: ",response)
            if (response?.status===200 && response?.data?.message ){
                showToastMessage("Note Deleted Successfully","delete");
                getAllNotes()
            }
        }catch(error){
            console.log(error)
            if (error.response && error.response.data && error.response.data.message){
                console.log("An unexpected error occured.Please try again");
            }
        }
    }
    //Get User Info 
    const getUserInfo=async()=>{
        try{
            const response=await axiosInstance.get("/get-user");
            if (response.data && response.data.foundUser){
                setUserInfo(response.data.foundUser)
            }
        }catch(error){
            if (error.response?.status===401){
                localStorage.clear();
                navigate("/login");
            }
        }
    }
    const onSearchNote=async(query)=>{
        try{
            const filteredNotes=allNotes.filter((eachNote)=>
                (eachNote.title.toLowerCase().includes(query.toLowerCase()) || (eachNote.content.toLowerCase().includes(query.toLowerCase()))
            ));
            if (filteredNotes){
                setIsSearch(true);
                setAllNotes(filteredNotes);
            }
        }catch(error){
            console.log(error)
        }
    }
    const handleClearSearch=()=>{
        setIsSearch(false);
        getAllNotes();
    }
    //Get all notes
    const getAllNotes=async()=>{
        try{
            const response=await axiosInstance.get("/get-all-notes");
            console.log("the get-all-notes : ",response.data?.foundnotes)
             if (response.data && response.data.foundnotes){
                setAllNotes(response.data?.foundnotes);
             }
        }catch(error){
            console.log(error)
        }
    }

    useEffect(()=>{
        getAllNotes();
        getUserInfo();
        return ()=>{}
    },[]);

    const formatDatetoString=(createdOn)=>{
        const date = new Date(createdOn);
        return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        });
    }
    return(
        <div className="relative w-screen h-screen flex flex-col justify-start items-start">
            <Navbar userInfo={userInfo} onSearchNote={onSearchNote} handleClearSearch={handleClearSearch} />
            <div className="w-full px-5 mt-2 grid grid-cols-3 gap-y-5">
                {allNotes.length===0?
                    <EmptyCard isSearch ={isSearch }/>
                    :
                    allNotes.map((eachNote,index)=>(
                    <NoteCard 
                    key={eachNote._id}
                    id={eachNote._id}
                    title={eachNote.title}
                    date={formatDatetoString(eachNote.createdOn)} 
                    content={eachNote.content}
                    tags={eachNote.tags}
                    isPinned={eachNote.isPinned} 
                    onEditNote={()=>{onEditNote(eachNote)}}
                    onDeleteNote={()=>{onDeleteNote(eachNote)}}
                    onPinNote={()=>{onPinNote(eachNote._id)}}  />
                    ))
                }
                
                
            </div>
                <button onClick={()=>{
                    setOpenAddEditModal({isShown:true,type:"add",data:null})
                    }} className="absolute right-10 bottom-10 z-50 bg-primary m-5 flex justify-center items-center hover:bg-blue-600 rounded-lg ">
                    <MdAdd className="text-[40px] text-white" />
                </button>
                <Modal 
                    isOpen={openAddEditModal.isShown}
                    onRequestClose={()=>{}}
                    style={{
                        overlay:{
                            backgroundColor:"rgba(0,0,0,0.2)",
                        },
                    }}
                    contentLabel=""
                    className="w-[40%] max-h-[80vh] bg-white rounded p-5 overflow-y-auto mx-auto mt-14"
                >
                    <AddEditNotes 
                    type={openAddEditModal.type}
                    noteData={openAddEditModal.data}
                    onClose={()=>{
                        setOpenAddEditModal({isShown:false,type:"add",data:null })
                    }}
                    getAllNotes={getAllNotes} 
                    showToastMessage={showToastMessage} />
                </Modal>

                <Toast 
                    isShown={showToastMsg.isShown}
                    message={showToastMsg.message}
                    type={showToastMsg.type}
                    onClose={handleCloseToast}
                />
                
        </div>

    )
}

export default Home