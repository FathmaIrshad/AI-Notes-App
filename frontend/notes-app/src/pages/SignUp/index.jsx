import { useState } from 'react';
import {Link, useNavigate} from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar'
import { AiOutlineEyeInvisible } from "react-icons/ai";
import {validateEmail} from '../../utils/helper';
import axiosInstance from '../../utils/axiosinstance';

const SignUp=()=>{
    const [userName,setuserName]=useState("")
    const [userEmail,setuserEmail]=useState("")
    const [userPassword,setuserPassword]=useState("")
    const [errMsg,seterrMsg]=useState("")
    const navigate=useNavigate();

    const onChangeEmail=(event)=>{
        setuserEmail(event.target.value)
    }
    const onChangePassword=(event)=>{
        setuserPassword(event.target.value)
    }
    const onChangeName=(event)=>{
        setuserName(event.target.value)
    }
    const onBlurName=()=>{
        if (userName=="")
            {
                seterrMsg("Please enter a Name")
            }
    }
    const onBlurEmail=()=>{
        if (userEmail==""){
            seterrMsg("Please enter an Email")
        }
    }
    const onBlurPassword=()=>{
        if (userPassword==""){
            seterrMsg("Please enter a Password")
        }
    }
    const handleSubmit=async(event)=>{
        event.preventDefault()
        if (!validateEmail(userEmail)) {
            seterrMsg("Please enter a valid email")
            return
        }
        if (userName && userEmail && userPassword){
            seterrMsg("")
        }
         try{
            const response=await axiosInstance.post("/create-account",
                {
                    fullName:userName,
                    email:userEmail,
                    password:userPassword
                }
            );
            if (response.data && response.data.accessToken){
                localStorage.setItem("token", response.data.accessToken);
                navigate("/login");
            }else if(response.data && response.data.message){
                seterrMsg(response.data.message)
            }
        }catch(error){
            //Handle login error
            if (error.response && error.response.data && error.response.data.message){
                seterrMsg(error.response.data.message);
            }else{
                seterrMsg("An unexpected error occured. Please try again");
            }
        }
        
    }
    return(
        <div>
            <Navbar />
            <div className="min-h-screen bg-[#FDFDFD] flex flex-col items-center justify-center ">
                <form onSubmit={handleSubmit} className="bg-[#FEFEFE] w-1/4 flex flex-col items-left  border border-[#F2F2F2] rounded-md p-8">
                    <h2 classNAme="font-bold text-secondary">SignUp</h2>
                    <div className="w-9/10 border border-[#EAEAEA] rounded-md p-3 m-3">
                        <input type= "text" placeholder="Name" value={userName} onChange={onChangeName} onBlur={onBlurName} />
                    </div>
                    <div className="w-9/10 border border-[#EAEAEA] rounded-md p-3 m-3">
                        <input type= "text" placeholder="Email" value={userEmail} onChange={onChangeEmail} onBlur={onBlurEmail}/>
                    </div>
                    <div className="w-9/10 flex justify-between border border-[#EAEAEA] rounded-md p-3 m-3">
                        <input type="password" placeholder='Password' value={userPassword} onChange={onChangePassword} onBlur={onBlurPassword }/>
                        <AiOutlineEyeInvisible />
                    </div>
                    {errMsg && <p className="text-red-500 text-sm">{errMsg}</p>}
                    <button className="btn-primary mb-3">Create Account</button>
                    <div className="text-xs flex items-center justify-center">
                        <p className="text-secondary">Already have an account?</p>
                        <Link to="/login" className="text-600 text-primary underline">Login</Link>
                    </div>
                </form>
                
            </div>
        </div>

    )
    
}

export default SignUp



    
