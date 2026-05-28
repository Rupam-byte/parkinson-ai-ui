import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (foundUser) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify(foundUser)
      );

      alert("Login Successful");

      navigate("/dashboard");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 bg-blue-700 text-white flex-col justify-center px-20">

        <h1 className="text-6xl font-bold leading-tight mb-6">
          Parkinson's Disease Detection
        </h1>

        <p className="text-xl text-blue-100 mb-10 leading-relaxed">
          AI-powered Brain MRI analysis system.
        </p>

      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-100">

        <div className="bg-white w-[420px] p-10 rounded-3xl shadow-2xl">

          <div className="text-center mb-10">
            <h1 className="text-5xl font-bold text-blue-600 mb-3">
              Welcome
            </h1>

            <p className="text-gray-500">
              Login to continue
            </p>
          </div>

          <div className="space-y-5">

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full p-4 rounded-xl border"
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full p-4 rounded-xl border"
            />

            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white py-4 rounded-xl"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/forgot-password")}
              className="text-red-500 w-full"
            >
              Forgot Password?
            </button>

            <div className="text-center">

              <p className="text-gray-500">
                Don’t have an account?
              </p>

              <button
                onClick={() => navigate("/signup")}
                className="text-blue-600 font-semibold mt-2"
              >
                Create Account
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;