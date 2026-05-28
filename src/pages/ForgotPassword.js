import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ForgotPassword() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const handleResetPassword = () => {

    // CHECK EMPTY
    if (
      !email ||
      !newPassword ||
      !confirmPassword
    ) {

      toast.error("Please fill all fields");
      return;

    }

    // PASSWORD MATCH
    if (newPassword !== confirmPassword) {

      toast.error("Passwords do not match");
      return;

    }

    // GET USERS
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    // FIND USER
    const userIndex = users.findIndex(
      (user) =>
        user.email.toLowerCase() ===
        email.toLowerCase()
    );

    // USER NOT FOUND
    if (userIndex === -1) {

      toast.error("No account found");
      return;

    }

    // UPDATE PASSWORD
    users[userIndex].password = newPassword;

    // SAVE UPDATED USERS
    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    toast.success("Password Reset Successful");

    setTimeout(() => {

      navigate("/");

    }, 1500);

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white w-[450px] p-10 rounded-3xl shadow-2xl">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-blue-600 mb-3">
            Forgot Password
          </h1>

          <p className="text-gray-500">
            Reset your account password
          </p>

        </div>

        <div className="space-y-4">

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* NEW PASSWORD */}
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) =>
              setNewPassword(e.target.value)
            }
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* CONFIRM PASSWORD */}
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(e.target.value)
            }
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* BUTTON */}
          <button
            onClick={handleResetPassword}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold"
          >
            Reset Password
          </button>

          {/* BACK */}
          <div className="text-center">

            <button
              onClick={() => navigate("/")}
              className="text-blue-600 font-semibold hover:underline"
            >
              Back to Login
            </button>

          </div>

        </div>

      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
      />

    </div>

  );
}

export default ForgotPassword;