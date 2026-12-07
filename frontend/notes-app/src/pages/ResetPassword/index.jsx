import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import PasswordInput from "../../components/Input/PasswordInput";
import axiosInstance from "../../utils/axiosinstance";

const ResetPassword = () => {
  const { userId, token } = useParams();
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();

    if (newPassword.length < 6) {
      setErrMsg("Password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrMsg("Passwords do not match");
      return;
    }

    setErrMsg("");
    setIsLoading(true);

    try {
      const response = await axiosInstance.post(
        `/reset-password/${userId}/${token}`,
        { newPassword }
      );

      if (!response.data.error) {
        setSuccessMsg("Password updated! Redirecting to login...");
        setTimeout(() => navigate("/login"), 2000);
      }
    } catch (error) {
      setErrMsg(error.response?.data?.message || "Invalid or expired reset link");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFD]">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4">
        <form
          onSubmit={handleReset}
          className="bg-white w-11/12 sm:w-96 flex flex-col border border-gray-200 rounded-md p-8"
        >
          <h2 className="text-xl font-bold text-secondary mb-4">Reset Password</h2>

          <PasswordInput
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => {
              setNewPassword(e.target.value);
              setErrMsg("");
            }}
          />

          <PasswordInput
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setErrMsg("");
            }}
          />

          {errMsg && <p className="text-xs text-red-500 mb-3">{errMsg}</p>}
          {successMsg && <p className="text-xs text-green-600 mb-3">{successMsg}</p>}

          <button type="submit" disabled={isLoading} className="btn-primary w-full mb-3">
            {isLoading ? "Updating..." : "Reset Password"}
          </button>

          <div className="text-xs text-center">
            <Link to="/login" className="text-primary underline">
              Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
