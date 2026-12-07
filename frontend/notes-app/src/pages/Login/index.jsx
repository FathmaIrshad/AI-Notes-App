import { useState } from 'react';
import {Navigate,Link,useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Cookies from 'js-cookie';
import axiosInstance from '../../utils/axiosinstance';
import PasswordInput from '../../components/Input/PasswordInput'
import {validateEmail} from '../../utils/helper';

const Login=(props)=>{
    const [userEmail,setuserEmail]=useState("")
    const [userPassword,setuserPassword]=useState("")
    // const [showSubmitErr,setshowSubmitErr]=useState(false)
    const [errMsg,seterrMsg]=useState("");
    const [isDemoLoading, setIsDemoLoading] = useState(false);

    const navigate = useNavigate();

    const onChangeEmail=(event)=>{
        setuserEmail(event.target.value)
        seterrMsg("")
    }
    const onChangePassword=(event)=>{
        setuserPassword(event.target.value)
        seterrMsg("")
    }
    const onBlurPasswordInput=()=>{
        if (userPassword==""){
            seterrMsg("Please enter the Password")
        }
    }
    const onBlurEmailInput=()=>{
        if (userEmail==""){
            seterrMsg("Please enter the Email")
        }
    }
    // const onSubmitSuccess=(jwtToken)=>{
    //     setshowSubmitErr(false)
    //     const {history}=props

    //     Cookies.set('token',jwtToken,{
    //         expires:"30d",
    //         path:"/"
    //     });
    //     console.log('token')
    //     // history.replace("/");
    //     navigate("/", { replace: true }); 
    // }
    // const onSubmitFailure=(errMsg)=>{
    //     setshowSubmitErr(true)
    //     seterrMsg(errMsg)
    // }
    
    const handleLogin=async(e)=>{
        e.preventDefault()
        if (!validateEmail(userEmail)){
            seterrMsg("Please enter a valid email address")
            return;
        }
        
        // const userDetails={userEmail,userPassword}
        // const url="http://localhost:8000/login";
        // const options={
        //     method:"POST",
        //     headers: {
        //     "Content-Type": "application/json",
        //     },
        //     body:JSON.stringify(userDetails),
        // }
        // const response=await fetch(url,options)
        // const data=await response.json()
        // if (response.ok===true){
        //     onSubmitSuccess(data.jwtToken)
        // }else{
        //     onSubmitFailure(data.errMsg)
        // }

        try{
            const response=await axiosInstance.post("/login",
                {
                    email:userEmail,
                    password:userPassword
                }
            );
            if (response.data && response.data.accessToken){
                localStorage.setItem("token", response.data.accessToken);
                navigate("/");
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
    
    const handleDemoLogin=async()=>{
        const demoEmail="demo@notesapp.com";
        const demoPassword="Demo@1234";

        setuserEmail(demoEmail);
        setuserPassword(demoPassword);
        seterrMsg("");
        setIsDemoLoading(true);

        await handleLogin(demoEmail,demoPassword);
        setIsDemoLoading(false);
    }
    // const jwtToken = Cookies.get("jwt_token");
    //     if (jwtToken !== undefined) {
    //     return <Navigate to="/" replace />;
    // }
    return(
        <div>
            <Navbar />
            <div className="min-h-screen bg-[#FDFDFD] flex flex-col items-center justify-center ">
                <form onSubmit={handleLogin} className="bg-[#FEFEFE] w-1/4 flex flex-col items-left  border border-[#F2F2F2] rounded-md p-8">
                    <h2 className="font-bold text-secondary">Login</h2>
                    <div className="w-9/10 border border-[#EAEAEA] rounded-md p-3 m-3">
                        <input type="text" placeholder="Email" value={userEmail} onChange={onChangeEmail} onBlur={onBlurEmailInput} />
                    </div>
                    <PasswordInput value={userPassword} onChange={onChangePassword} onBlur={onBlurPasswordInput} />
                    {errMsg && <p className="text-xs text-red-500 mb-3">{errMsg}</p>}
                    <button className="btn-primary mb-3">Login</button>

                    <button type="button" onClick={handleDemoLogin} disabled={isDemoLoading} className="w-full py-2 mb-3 text-xs font-medium text-primary border border-primary rounded-md hover:bg-blue-50 transition-colors cursor-pointer disabled:opacity-50" >
                        {isDemoLoading?"Logging into Demo":"Try Demo Account"}Demo Login
                    </button>

                    <div className="text-xs flex items-center justify-center text-secondary">
                        Not registered yet?
                        <Link to="/signup" className="text-primary underline mx-2">Create an Account</Link>
                    </div>
                    <div className="w-full flex justify-center mt-3">
                        <Link to="/forgot-password" className="text-xs text-primary hover:underline">
                            Forgot Password?
                        </Link>
                    </div>
                </form>
                
            </div>
        </div>

    )
    
}

export default Login