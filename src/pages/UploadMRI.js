import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function UploadMRI() {

  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);

  // ✅ Allowed MRI File Types
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "application/dicom",
    "application/octet-stream"
  ];

  // ✅ HANDLE FILE SELECT
  const handleFile = (selectedFile) => {

    if (!selectedFile) return;

    const valid =
      allowedTypes.includes(selectedFile.type) ||
      selectedFile.name.endsWith(".dcm") ||
      selectedFile.name.endsWith(".nii");

    if (!valid) {
      toast.error("Unsupported MRI format");
      return;
    }

    setFile(selectedFile);

    // ✅ IMAGE PREVIEW
    if (selectedFile.type.includes("image")) {

      setPreview(
        URL.createObjectURL(selectedFile)
      );

    } else {

      setPreview(null);

    }

    toast.success("MRI File Selected ✅");
  };

  // ✅ ANALYZE MRI
  const handleUpload = async () => {

    if (!file) {
      toast.error("Please select MRI file");
      return;
    }

    try {

      setUploading(true);

      // ==========================================
      // ✅ FUTURE BACKEND INTEGRATION READY
      // ==========================================

      /*
      LATER CONNECT LIKE THIS:

      const formData = new FormData();
      formData.append("mri", file);

      const response = await fetch(
        "http://localhost:5000/predict",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();
      */

      // ==========================================
      // ✅ CURRENT DEMO AI SIMULATION
      // ==========================================

      setTimeout(() => {

        const predictionResult =
          Math.random() > 0.5
            ? "Parkinson Detected"
            : "Normal";

        const confidence =
          (
            85 +
            Math.random() * 14
          ).toFixed(2);

        const risk =
          (
            50 +
            Math.random() * 45
          ).toFixed(2);

        // ✅ SAVE RESULT
        const resultData = {

          fileName: file.name,

          uploadDate:
            new Date().toLocaleString(),

          prediction: predictionResult,

          confidence: confidence,

          risk: risk,

          preview: preview
        };

        // ✅ SAVE LATEST RESULT
        localStorage.setItem(
          "latestMRI",
          JSON.stringify(resultData)
        );

        // ✅ SAVE HISTORY
        const history =
          JSON.parse(
            localStorage.getItem(
              "predictionHistory"
            )
          ) || [];

        history.push(resultData);

        localStorage.setItem(
          "predictionHistory",
          JSON.stringify(history)
        );

        toast.success(
          "MRI Analysis Complete 🧠"
        );

        setUploading(false);

        // ✅ DIRECTLY GO TO RESULT PAGE
        navigate("/prediction");

      }, 3000);

    } catch (error) {

      console.log(error);

      setUploading(false);

      toast.error(
        "MRI analysis failed"
      );
    }
  };

  return (

    <div className="min-h-screen bg-[#edf4ff] flex items-center justify-center p-6">

      <ToastContainer
        position="top-right"
        autoClose={3000}
      />

      <div className="bg-white w-full max-w-3xl p-10 rounded-3xl shadow-2xl border border-blue-100">

        {/* TITLE */}
        <div className="text-center mb-10">

          <h1 className="text-5xl font-bold text-blue-900 mb-4">
            🧠 Upload Brain MRI
          </h1>

          <p className="text-slate-500 text-lg">
            AI-powered Parkinson detection system
          </p>

        </div>

        {/* DRAG DROP */}
        <div
          className={`border-2 border-dashed rounded-3xl p-12 text-center transition-all
          
          ${
            dragActive
              ? "border-blue-600 bg-blue-50"
              : "border-blue-200 bg-blue-50/40"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() =>
            setDragActive(false)
          }
          onDrop={(e) => {

            e.preventDefault();

            setDragActive(false);

            handleFile(
              e.dataTransfer.files[0]
            );
          }}
        >

          <div className="text-7xl mb-5">
            🏥
          </div>

          <h2 className="text-3xl font-bold text-slate-700 mb-3">
            Drag & Drop MRI File
          </h2>

          <p className="text-slate-500 mb-6">
            Supports JPG, PNG, DICOM & NIfTI
          </p>

          <input
            type="file"
            accept=".jpg,.jpeg,.png,.dcm,.nii"
            className="hidden"
            id="mriUpload"
            onChange={(e) =>
              handleFile(
                e.target.files[0]
              )
            }
          />

          <label
            htmlFor="mriUpload"
            className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-2xl cursor-pointer transition text-lg"
          >
            Browse MRI File
          </label>

        </div>

        {/* FILE PREVIEW */}
        {file && (

          <div className="mt-8 bg-blue-50 border border-blue-100 p-6 rounded-3xl">

            <div className="flex justify-between items-center mb-5">

              <div>

                <h3 className="font-bold text-xl text-slate-800">
                  {file.name}
                </h3>

                <p className="text-slate-500">
                  {(file.size / 1024).toFixed(2)} KB
                </p>

              </div>

              <button
                onClick={() => {

                  setFile(null);
                  setPreview(null);

                }}
                className="text-red-500 font-bold text-lg"
              >
                Remove
              </button>

            </div>

            {/* IMAGE PREVIEW */}
            {preview && (

              <img
                src={preview}
                alt="MRI Preview"
                className="w-full h-80 object-cover rounded-2xl border"
              />

            )}

          </div>

        )}

        {/* ANALYZE BUTTON */}
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className={`w-full mt-8 py-5 rounded-2xl text-white font-bold text-xl transition-all
          
          ${
            file && !uploading
              ? "bg-green-600 hover:bg-green-700 shadow-xl"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >

          {uploading
            ? "🧠 AI Processing MRI..."
            : "Analyze MRI"}

        </button>

        {/* LOADING */}
        {uploading && (

          <div className="w-full bg-gray-200 rounded-full h-4 mt-6 overflow-hidden">

            <div className="bg-blue-700 h-4 animate-pulse w-full"></div>

          </div>

        )}

      </div>

    </div>
  );
}

export default UploadMRI;