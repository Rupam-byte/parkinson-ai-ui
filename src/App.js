import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import UploadMRI from "./pages/UploadMRI";
import Prediction from "./pages/Prediction";
import ForgotPassword from "./pages/ForgotPassword";
import History from "./pages/History";
function App() {

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  return (
    <BrowserRouter>

      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={<Login />}
        />

        {/* SIGNUP */}
        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* FORGOT PASSWORD */}
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            currentUser ? (
              <Dashboard />
            ) : (
              <Login />
            )
          }
        />

        {/* MRI UPLOAD */}
        <Route
          path="/upload-mri"
          element={
            currentUser ? (
              <UploadMRI />
            ) : (
              <Login />
            )
          }
        />

        {/* PREDICTION */}
        <Route
          path="/prediction"
          element={
            currentUser ? (
              <Prediction />
            ) : (
              <Login />
            )
          }
        />
        {/* HISTORY */}
        <Route
  path="/history"
  element={<History />}
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;