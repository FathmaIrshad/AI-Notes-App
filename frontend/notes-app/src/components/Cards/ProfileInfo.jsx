import React from 'react'
import {getInitials} from "../../utils/helper"


const ProfileInfo = ({userInfo,onLogout}) => {
  return (
    <div className="flex justify-center align-center">
        <div className="flex justify-center items-center w-9 h-9 m-3 rounded-full bg-[#EFF3F9]">{getInitials(userInfo?.fullName)}</div>
        <div>
            <p>{userInfo?.fullName}</p>
            <button className="cursor-pointer text-secondary no-underline hover:underline" onClick={onLogout}>Logout</button>
        </div>
    </div>
  )
}

export default ProfileInfo