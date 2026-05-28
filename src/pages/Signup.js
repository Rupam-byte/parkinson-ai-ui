import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Signup() {

  const navigate = useNavigate();

  // FORM DATA
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Doctor"
  });

  // OTP STATES
  const [showOTPBox, setShowOTPBox] = useState(false);
  const [generatedOTP, setGeneratedOTP] = useState("");
  const [enteredOTP, setEnteredOTP] = useState("");

  // TIMER + LOADING
  const [otpTimer, setOtpTimer] = useState(30);
  const [loading, setLoading] = useState(false);

  // PASSWORD GENERATOR
  const generatePassword = () => {

    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const special = "@$!%*?&";

    const allChars =
      upper + lower + numbers + special;

    let password =
      upper[Math.floor(Math.random() * upper.length)] +
      lower[Math.floor(Math.random() * lower.length)] +
      numbers[Math.floor(Math.random() * numbers.length)] +
      special[Math.floor(Math.random() * special.length)];

    for (let i = 0; i < 6; i++) {

      password +=
        allChars[
          Math.floor(Math.random() * allChars.length)
        ];

    }

    return password
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");
  };

  const [suggestedPassword] =
    useState(generatePassword());

  // OTP TIMER
  useEffect(() => {

    let interval;

    if (showOTPBox && otpTimer > 0) {

      interval = setInterval(() => {

        setOtpTimer((prev) => prev - 1);

      }, 1000);

    }

    return () => clearInterval(interval);

  }, [showOTPBox, otpTimer]);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  // SIGNUP FUNCTION
  const handleSignup = () => {

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    // EMPTY FIELD CHECK
    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {

      toast.error("Please fill all fields");
      return;

    }

    // PASSWORD MATCH
    if (
      formData.password !==
      formData.confirmPassword
    ) {

      toast.error("Passwords do not match");
      return;

    }

    // PASSWORD VALIDATION
    if (
      !passwordRegex.test(formData.password)
    ) {

      toast.error(
        "Password must contain uppercase, lowercase, number & special character"
      );

      return;

    }

    // GET USERS
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    // CHECK EXISTING ACCOUNT
    const existingUser = users.find(
      (user) =>
        user.email.toLowerCase() ===
        formData.email.toLowerCase()
    );

    if (existingUser) {

      toast.error(
        "Account already exists with this email"
      );

      return;

    }

    // GENERATE OTP
    const otp =
      Math.floor(100000 + Math.random() * 900000);

    setGeneratedOTP(otp.toString());

    setShowOTPBox(true);

    setOtpTimer(30);

    toast.info(`Your OTP is: ${otp}`);

  };

  // VERIFY OTP
  const verifyOTP = () => {

    setLoading(true);

    setTimeout(() => {

      if (enteredOTP === generatedOTP) {

        // GET EXISTING USERS
        const users =
          JSON.parse(localStorage.getItem("users")) || [];

        // CREATE USER
        const newUser = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role
        };

        // ADD USER
        users.push(newUser);

        // SAVE USERS
        localStorage.setItem(
          "users",
          JSON.stringify(users)
        );

        // SAVE CURRENT USER
        localStorage.setItem(
          "currentUser",
          JSON.stringify(newUser)
        );

        toast.success(
          "🎉 Account Created Successfully"
        );

        setTimeout(() => {

          navigate("/");

        }, 1500);

      } else {

        toast.error("Invalid OTP");

      }

      setLoading(false);

    }, 2000);

  };

  // RESEND OTP
  const resendOTP = () => {

    const newOTP =
      Math.floor(100000 + Math.random() * 900000);

    setGeneratedOTP(newOTP.toString());

    setOtpTimer(30);

    toast.info(`New OTP: ${newOTP}`);

  };

  return (

    <div className="min-h-screen flex">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 bg-blue-700 text-white flex-col justify-center px-20">

        <h1 className="text-6xl font-bold leading-tight mb-6">
          Join Parkinson AI Platform
        </h1>

        <p className="text-xl text-blue-100 mb-10 leading-relaxed">
          Register to access AI-powered Parkinson’s disease detection system.
        </p>

      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-100 py-10">

        <div className="bg-white w-[450px] p-10 rounded-3xl shadow-2xl">

          <div className="text-center mb-8">

            <h1 className="text-5xl font-bold text-blue-600 mb-3">
              Sign Up
            </h1>

            <p className="text-gray-500">
              Create your account
            </p>

          </div>

          <div className="space-y-4">

            {/* NAME */}
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            {/* ROLE */}
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Doctor</option>
              <option>Researcher</option>
              <option>Admin</option>
              <option>Patient</option>
            </select>

            {/* PASSWORD */}
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            {/* SUGGESTED PASSWORD */}
            <p className="text-sm text-gray-500">

              Suggested Password:

              <span className="font-mono ml-2 text-blue-600">
                {suggestedPassword}
              </span>

            </p>

            {/* CONFIRM PASSWORD */}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            {/* BUTTON */}
            <button
              onClick={handleSignup}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition duration-300"
            >
              Create Account
            </button>

            {/* LOGIN */}
            <div className="text-center">

              <button
                onClick={() => navigate("/")}
                className="text-blue-600 font-semibold hover:underline"
              >
                Already have an account? Login
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* OTP MODAL */}
      {showOTPBox && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">

          <div className="bg-white w-[400px] p-8 rounded-3xl shadow-2xl">

            <h2 className="text-3xl font-bold text-blue-600 text-center mb-3">
              OTP Verification
            </h2>

            <p className="text-center text-gray-500 mb-5">
              Enter the OTP sent to your email
            </p>

            {/* OTP INPUT */}
            <input
              type="text"
              placeholder="Enter OTP"
              value={enteredOTP}
              onChange={(e) =>
                setEnteredOTP(e.target.value)
              }
              className="w-full p-4 border rounded-xl text-center text-2xl tracking-widest mb-5 outline-none"
            />

            {/* TIMER */}
            <p className="text-center mb-4">

              OTP expires in:

              <span className="font-bold text-red-500 ml-2">
                {otpTimer}s
              </span>

            </p>

            {/* VERIFY BUTTON */}
            <button
              onClick={verifyOTP}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl mb-4 transition duration-300"
            >
              {loading
                ? "Verifying..."
                : "Verify OTP"}
            </button>

            {/* RESEND BUTTON */}
            <button
              onClick={resendOTP}
              disabled={otpTimer > 0}
              className={`w-full py-3 rounded-xl transition duration-300 ${
                otpTimer > 0
                  ? "bg-gray-300 text-gray-500"
                  : "bg-green-600 hover:bg-green-700 text-white"
              }`}
            >
              {otpTimer > 0
                ? `Resend OTP in ${otpTimer}s`
                : "Resend OTP"}
            </button>

          </div>

        </div>

      )}

      {/* TOAST */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
      />

    </div>

  );
}

export default Signup;