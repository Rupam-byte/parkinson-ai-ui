import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {

  const navigate = useNavigate();

  // ✅ CURRENT USER
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("currentUser"))
  );

  // ✅ ACTIVE MENU
  const [active, setActive] = useState("Overview");

  // ✅ DARK MODE
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  // ✅ SAVE THEME
  useEffect(() => {

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );

  }, [darkMode]);

  // ✅ EDIT PROFILE
  const [editData, setEditData] = useState({
    name: user?.name || "",
    email: user?.email || ""
  });

  // ✅ DELETE ACCOUNT
  const [deleteText, setDeleteText] =
    useState("");

  // ✅ SIDEBAR MENU
  const menu = [
    "Overview",
    "Upload MRI",
    "AI Prediction",
    "MRI History",
    "Analytics",
    "Settings"
  ];

  // 📈 PATIENT DATA
  const patientData = [
    { month: "Jan", patients: 20 },
    { month: "Feb", patients: 35 },
    { month: "Mar", patients: 50 },
    { month: "Apr", patients: 70 },
    { month: "May", patients: 95 },
    { month: "Jun", patients: 120 }
  ];

  // 🧠 AI ACCURACY DATA
  const accuracyData = [
    { model: "v1", accuracy: 82 },
    { model: "v2", accuracy: 88 },
    { model: "v3", accuracy: 91 },
    { model: "v4", accuracy: 94 },
    { model: "v5", accuracy: 96 }
  ];

  // ✅ SAVE PROFILE
  const handleSaveProfile = () => {

    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    const updatedUsers = users.map((u) =>
      u.email === user.email
        ? {
            ...u,
            name: editData.name,
            email: editData.email
          }
        : u
    );

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    const updatedCurrentUser = {
      ...user,
      name: editData.name,
      email: editData.email
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(updatedCurrentUser)
    );

    setUser(updatedCurrentUser);

    alert("Profile Updated Successfully ✅");
  };

  // ✅ DELETE ACCOUNT
  const handleDeleteAccount = () => {

    if (deleteText !== "DELETE") {
      alert("Please type DELETE correctly");
      return;
    }

    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    const filteredUsers = users.filter(
      (u) => u.email !== user.email
    );

    localStorage.setItem(
      "users",
      JSON.stringify(filteredUsers)
    );

    localStorage.removeItem("currentUser");

    alert("Account Deleted Permanently");

    navigate("/");
  };

  return (

    <div
      className={`flex min-h-screen ${
        darkMode
          ? "bg-slate-900"
          : "bg-[#edf4ff]"
      }`}
    >

      {/* SIDEBAR */}
      <div
        className={`w-64 p-6 flex flex-col justify-between shadow-2xl
        
        ${
          darkMode
            ? "bg-slate-800 text-white"
            : "bg-gradient-to-b from-blue-800 to-blue-950 text-white"
        }`}
      >

        <div>

          <h1 className="text-3xl font-bold mb-12">
            🧠 Parkinson AI
          </h1>

          {menu.map((item) => (

            <button
              key={item}
              onClick={() => {

                if (item === "Upload MRI") {

                  navigate("/upload-mri");

                } else {

                  setActive(item);

                }

              }}
              className={`w-full text-left px-5 py-3 rounded-xl mb-3 transition-all duration-300
              
              ${
                active === item
                  ? "bg-blue-500 shadow-lg"
                  : "hover:bg-blue-700"
              }`}
            >
              {item}
            </button>

          ))}

        </div>

        {/* LOGOUT */}
        <button
          onClick={() => {

            localStorage.removeItem(
              "currentUser"
            );

            navigate("/");

          }}
          className="bg-red-500 hover:bg-red-600 py-3 rounded-xl font-semibold"
        >
          Logout
        </button>

      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8">

        {/* HEADER */}
        <div className="mb-10">

          <h2
            className={`text-5xl font-bold mb-2
            
            ${
              darkMode
                ? "text-white"
                : "text-slate-800"
            }`}
          >
            Welcome, {user?.name} 👋
          </h2>

          <p
            className={`text-lg
            
            ${
              darkMode
                ? "text-slate-300"
                : "text-slate-600"
            }`}
          >
            Role: {user?.role}
          </p>

        </div>

        {/* OVERVIEW */}
        {active === "Overview" && (

          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              <div className="bg-white p-6 rounded-3xl shadow-lg border border-blue-100">

                <h3 className="text-slate-500 text-lg">
                  Total Patients
                </h3>

                <p className="text-4xl font-bold text-blue-900 mt-3">
                  142
                </p>

              </div>

              <div className="bg-white p-6 rounded-3xl shadow-lg border border-blue-100">

                <h3 className="text-slate-500 text-lg">
                  AI Accuracy
                </h3>

                <p className="text-4xl font-bold text-green-600 mt-3">
                  95.2%
                </p>

              </div>

              <div className="bg-white p-6 rounded-3xl shadow-lg border border-blue-100">

                <h3 className="text-slate-500 text-lg">
                  High Risk Cases
                </h3>

                <p className="text-4xl font-bold text-red-500 mt-3">
                  18
                </p>

              </div>

            </div>

            {/* QUICK ACTIONS */}
            <div className="mt-8 bg-white p-8 rounded-3xl shadow-lg border border-blue-100">

              <h3 className="text-2xl font-bold mb-6 text-slate-800">
                Quick Actions
              </h3>

              <div className="flex gap-5 flex-wrap">

                <button
                  onClick={() =>
                    navigate("/upload-mri")
                  }
                  className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl"
                >
                  Upload MRI
                </button>

                <button
                  onClick={() =>
                    navigate("/prediction")
                  }
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl"
                >
                  Run AI Prediction
                </button>

              </div>

            </div>

          </>

        )}

        {/* AI PREDICTION */}
        {active === "AI Prediction" && (

          <div className="bg-white p-8 rounded-3xl shadow-xl">

            <h2 className="text-3xl font-bold text-blue-900 mb-5">
              AI Prediction Analytics
            </h2>

            <div className="grid md:grid-cols-2 gap-8">

              {/* PATIENT GRAPH */}
              <div>

                <h3 className="text-xl font-bold mb-4">
                  Patient Growth 📈
                </h3>

                <div className="h-[300px]">

                  <ResponsiveContainer width="100%" height="100%">

                    <LineChart data={patientData}>

                      <CartesianGrid strokeDasharray="3 3" />

                      <XAxis dataKey="month" />

                      <YAxis />

                      <Tooltip />

                      <Line
                        type="monotone"
                        dataKey="patients"
                        stroke="#1d4ed8"
                        strokeWidth={4}
                      />

                    </LineChart>

                  </ResponsiveContainer>

                </div>

              </div>

              {/* AI ACCURACY */}
              <div>

                <h3 className="text-xl font-bold mb-4">
                  AI Accuracy Trend 🧠
                </h3>

                <div className="h-[300px]">

                  <ResponsiveContainer width="100%" height="100%">

                    <LineChart data={accuracyData}>

                      <CartesianGrid strokeDasharray="3 3" />

                      <XAxis dataKey="model" />

                      <YAxis />

                      <Tooltip />

                      <Line
                        type="monotone"
                        dataKey="accuracy"
                        stroke="#059669"
                        strokeWidth={4}
                      />

                    </LineChart>

                  </ResponsiveContainer>

                </div>

              </div>

            </div>

          </div>

        )}

        {/* MRI HISTORY */}
        {active === "MRI History" && (

          <div className="bg-white p-8 rounded-3xl shadow-xl">

            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              MRI Prediction History
            </h2>

            {JSON.parse(
              localStorage.getItem(
                "predictionHistory"
              )
            )?.length > 0 ? (

              <div className="space-y-6">

                {JSON.parse(
                  localStorage.getItem(
                    "predictionHistory"
                  )
                )
                  .reverse()
                  .map((scan, index) => (

                    <div
                      key={index}
                      className="border border-blue-100 rounded-2xl p-5 bg-[#f8fbff]"
                    >

                      <div className="grid md:grid-cols-4 gap-6 items-center">

                        <img
                          src={scan.preview}
                          alt="MRI"
                          className="w-full h-40 object-cover rounded-2xl border"
                        />

                        <div>

                          <h3 className="font-bold text-lg">
                            {scan.fileName}
                          </h3>

                          <p className="text-slate-500 text-sm mt-1">
                            {scan.uploadDate}
                          </p>

                        </div>

                        <div>

                          <p className="text-red-600 font-bold text-lg">
                            {scan.prediction}
                          </p>

                          <p className="text-green-600 mt-2">
                            Confidence:
                            {" "}
                            {scan.confidence}%
                          </p>

                          <p className="text-yellow-600 mt-1">
                            Risk:
                            {" "}
                            {scan.risk}%
                          </p>

                        </div>

                        <div>

                          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl inline-block font-semibold">
                            Completed
                          </div>

                        </div>

                      </div>

                    </div>

                  ))}

              </div>

            ) : (

              <div className="text-center py-20">

                <h3 className="text-2xl font-bold text-slate-600 mb-3">
                  No MRI History Found
                </h3>

                <p className="text-slate-500">
                  Upload MRI scans to view prediction history
                </p>

              </div>

            )}

          </div>

        )}

        {/* ANALYTICS */}
        {active === "Analytics" && (

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            <div className="bg-white p-6 rounded-3xl shadow-lg">

              <h3 className="text-2xl font-bold mb-4 text-blue-900">
                Detection Accuracy
              </h3>

              <div className="h-[300px]">

                <ResponsiveContainer width="100%" height="100%">

                  <LineChart data={accuracyData}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="model" />

                    <YAxis />

                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#2563eb"
                      strokeWidth={4}
                    />

                  </LineChart>

                </ResponsiveContainer>

              </div>

            </div>

          </div>

        )}

        {/* SETTINGS */}
        {active === "Settings" && (

          <div className="space-y-8">

            {/* EDIT PROFILE */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-blue-100">

              <h2 className="text-3xl font-bold mb-6 text-blue-900">
                Edit Account Details
              </h2>

              <div className="space-y-4">

                <input
                  type="text"
                  placeholder="Full Name"
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      name: e.target.value
                    })
                  }
                  className="w-full p-4 rounded-xl border border-blue-200"
                />

                <input
                  type="email"
                  placeholder="Email"
                  value={editData.email}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      email: e.target.value
                    })
                  }
                  className="w-full p-4 rounded-xl border border-blue-200"
                />

                <button
                  onClick={handleSaveProfile}
                  className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl"
                >
                  Save Changes
                </button>

              </div>

            </div>

            {/* THEME */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-blue-100">

              <h2 className="text-3xl font-bold mb-6 text-blue-900">
                Theme Settings
              </h2>

              <button
                onClick={() =>
                  setDarkMode(!darkMode)
                }
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl"
              >
                Switch to {darkMode
                  ? "Light"
                  : "Dark"} Mode
              </button>

            </div>

            {/* DELETE ACCOUNT */}
            <div className="bg-red-50 border border-red-200 p-8 rounded-3xl shadow-lg">

              <h2 className="text-3xl font-bold text-red-600 mb-4">
                Delete Account
              </h2>

              <p className="text-slate-600 mb-4">
                Type <b>DELETE</b> to permanently remove your account.
              </p>

              <input
                type="text"
                placeholder="Type DELETE"
                value={deleteText}
                onChange={(e) =>
                  setDeleteText(
                    e.target.value
                  )
                }
                className="w-full p-4 rounded-xl border border-red-300 mb-5"
              />

              <button
                onClick={handleDeleteAccount}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl"
              >
                Permanently Delete Account
              </button>

            </div>

          </div>

        )}

      </div>

    </div>

  );
}

export default Dashboard;