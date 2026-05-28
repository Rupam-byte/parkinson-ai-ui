import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Settings() {
  const navigate = useNavigate();

  // CURRENT USER
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  // PROFILE STATES
  const [name, setName] = useState(
    currentUser?.name || ""
  );

  const [email, setEmail] = useState(
    currentUser?.email || ""
  );

  // DELETE INPUT
  const [deleteText, setDeleteText] = useState("");

  // THEME
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  // APPLY THEME
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("bg-gray-900");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("bg-gray-900");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // SAVE PROFILE
  const handleSaveProfile = () => {
    let users =
      JSON.parse(localStorage.getItem("users")) || [];

    // UPDATE USER
    users = users.map((user) => {
      if (user.email === currentUser.email) {
        return {
          ...user,
          name,
          email
        };
      }
      return user;
    });

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    // UPDATE CURRENT USER
    const updatedUser = {
      ...currentUser,
      name,
      email
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(updatedUser)
    );

    toast.success("Profile updated successfully");
  };

  // DELETE ACCOUNT
  const handleDeleteAccount = () => {

    if (deleteText !== "DELETE") {
      toast.error('Please type "DELETE" correctly');
      return;
    }

    let users =
      JSON.parse(localStorage.getItem("users")) || [];

    // REMOVE USER
    users = users.filter(
      (user) => user.email !== currentUser.email
    );

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    // REMOVE SESSION
    localStorage.removeItem("currentUser");

    toast.success("Account deleted permanently");

    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
    <div
      className={`min-h-screen p-10 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >

      {/* TITLE */}
      <h1 className="text-5xl font-bold mb-10">
        Settings
      </h1>

      {/* SETTINGS CONTAINER */}
      <div
        className={`rounded-3xl shadow-xl p-10 max-w-5xl ${
          darkMode
            ? "bg-gray-800"
            : "bg-white"
        }`}
      >

        {/* EDIT PROFILE */}
        <div className="mb-12">

          <h2 className="text-3xl font-bold text-blue-500 mb-6">
            Edit Account Details
          </h2>

          <div className="space-y-5">

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="Full Name"
              className="w-full p-4 rounded-xl border"
            />

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="Email"
              className="w-full p-4 rounded-xl border"
            />

            <button
              onClick={handleSaveProfile}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold"
            >
              Save Changes
            </button>

          </div>

        </div>

        {/* THEME */}
        <div className="mb-12 border-t pt-10">

          <h2 className="text-3xl font-bold text-purple-500 mb-6">
            Theme Settings
          </h2>

          <div className="flex items-center justify-between">

            <p className="text-lg">
              Enable Dark Mode
            </p>

            <button
              onClick={() =>
                setDarkMode(!darkMode)
              }
              className={`px-6 py-3 rounded-xl text-white font-semibold ${
                darkMode
                  ? "bg-green-600"
                  : "bg-gray-500"
              }`}
            >
              {darkMode
                ? "Dark Mode ON"
                : "Dark Mode OFF"}
            </button>

          </div>

        </div>

        {/* DELETE ACCOUNT */}
        <div className="border-t pt-10">

          <h2 className="text-3xl font-bold text-red-600 mb-6">
            Delete Account
          </h2>

          <p className="mb-5 text-gray-500">
            Type <b>DELETE</b> below to permanently
            remove your account.
          </p>

          <input
            type="text"
            value={deleteText}
            onChange={(e) =>
              setDeleteText(e.target.value)
            }
            placeholder='Type "DELETE"'
            className="w-full p-4 rounded-xl border mb-6"
          />

          <button
            onClick={handleDeleteAccount}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold"
          >
            Delete Account Permanently
          </button>

        </div>

      </div>

      <ToastContainer position="top-right" autoClose={3000} />

    </div>
  );
}

export default Settings;