import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import axiosInstance from "../../utils/axiosinstance";
import { validateEmail } from "../../utils/helper";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [resetLink, setResetLink] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setErrMsg("Please enter a valid email address");
      return;
    }

    setErrMsg("");
    setSuccessMsg("");
    setResetLink("");
    setIsLoading(true);

    try {
      const response = await axiosInstance.post("/forgot-password", { email });
      if (!response.data.error) {
        setSuccessMsg(response.data.message);
        if (response.data.resetLink) {
          setResetLink(response.data.resetLink);
        }
      }
    } catch (error) {
      setErrMsg(error.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFD]">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4">
        <form
          onSubmit={handleSubmit}
          className="bg-white w-11/12 sm:w-96 flex flex-col border border-gray-200 rounded-md p-8"
        >
          <h2 className="text-xl font-bold text-secondary mb-2">Forgot Password</h2>
          <p className="text-xs text-slate-500 mb-4">
            Enter your registered email address to get a password reset link.
          </p>

          <div className="w-full border border-[#EAEAEA] rounded-md p-3 mb-3">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrMsg("");
              }}
              className="w-full text-sm focus:outline-none"
            />
          </div>

          {errMsg && <p className="text-xs text-red-500 mb-3">{errMsg}</p>}
          {successMsg && <p className="text-xs text-green-600 mb-2">{successMsg}</p>}

          {resetLink && (
            <div className="bg-slate-50 border border-slate-200 rounded p-2.5 mb-3 text-xs break-all">
              <p className="font-medium text-slate-700 mb-1">Dev Reset Link (expires in 15m):</p>
              <a href={resetLink} className="text-primary underline">
                Click here to reset password
              </a>
            </div>
          )}

          <button type="submit" disabled={isLoading} className="btn-primary w-full mb-3">
            {isLoading ? "Generating..." : "Send Reset Link"}
          </button>

          <div className="text-xs text-center text-secondary">
            Remembered your password?{" "}
            <Link to="/login" className="text-primary underline">
              Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
 