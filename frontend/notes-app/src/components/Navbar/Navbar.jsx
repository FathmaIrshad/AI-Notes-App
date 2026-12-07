import ProfileInfo from "../Cards/ProfileInfo"
import SearchInput from "../SearchInput/SearchInput"
import {useState} from 'react'
import {useNavigate} from 'react-router-dom'

const Navbar=({userInfo,onSearchNote,handleClearSearch})=>{
    const navigate=useNavigate();
    const [searchQuery,setSearchQuery]=useState("")
    const onLogout=()=>{
        localStorage.clear()
        navigate("/login")
    }
    const onClearSearch=()=>{
        setSearchQuery("")
        handleClearSearch();
    }
    const handleSearch=()=>{
        if (searchQuery){
            onSearchNote(searchQuery)
        }
    }
    try{
    return(
        <div>
            <nav class="relative w-screen flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
                <div class="flex items-center">
                    <span class="text-xl font-semibold text-secondary text-800 tracking-wide">Notes</span>
                </div>
                {userInfo && 
                    <SearchInput 
                    className="absolute left-1/2"
                    value={searchQuery} 
                    onChange={(e)=>{setSearchQuery(e.target.value)}}
                    handleSearch={handleSearch} 
                    onClearSearch={onClearSearch} />
                }
                <div>
                    {userInfo && <ProfileInfo userInfo={userInfo} onLogout={onLogout}/>}
                </div>
            </nav>
        </div>
    )
    }
    catch(error){
        console.log(error)
    }
}
export default Navbar