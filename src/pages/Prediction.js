import { useEffect, useState } from "react";
import jsPDF from "jspdf";

function Prediction() {

  const [image, setImage] = useState(null);

  const [loading, setLoading] =
    useState(true);

  const [result, setResult] =
    useState(null);

  // LOAD MRI
  useEffect(() => {

    const uploadedImage =
      localStorage.getItem(
        "uploadedMRI"
      );

    if (uploadedImage) {

      setImage(uploadedImage);

      // SIMULATE AI
      setTimeout(() => {

        const aiResult = {
          prediction:
            Math.random() > 0.5
              ? "Parkinson Detected"
              : "Normal",

          confidence: (
            90 +
            Math.random() * 9
          ).toFixed(2),

          risk:
            Math.random() > 0.5
              ? "High Risk"
              : "Low Risk"
        };

        setResult(aiResult);

        setLoading(false);

      }, 3000);

    }

  }, []);

  // DOWNLOAD REPORT
  const downloadReport = () => {

    const doc = new jsPDF();

    doc.setFontSize(22);

    doc.text(
      "Parkinson MRI Report",
      20,
      20
    );

    doc.setFontSize(14);

    doc.text(
      `Prediction: ${result.prediction}`,
      20,
      50
    );

    doc.text(
      `Confidence: ${result.confidence}%`,
      20,
      70
    );

    doc.text(
      `Risk Level: ${result.risk}`,
      20,
      90
    );

    doc.save("MRI_Report.pdf");
  };

  return (

    <div className="min-h-screen bg-[#edf4ff] p-8">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="mb-10">

          <h1 className="text-5xl font-bold text-blue-900 mb-3">

            🧠 AI MRI Prediction

          </h1>

          <p className="text-slate-500 text-lg">

            Advanced Parkinson disease
            analysis powered by AI

          </p>

        </div>

        {/* MAIN CARD */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-blue-100">

          {/* MRI PREVIEW */}
          {image && (

            <div className="mb-10">

              <h2 className="text-2xl font-bold text-slate-700 mb-5">

                Uploaded MRI Scan

              </h2>

              <img
                src={image}
                alt="MRI"
                className="w-full max-h-[500px] object-contain rounded-3xl border"
              />

            </div>

          )}

          {/* LOADING */}
          {loading ? (

            <div className="text-center py-20">

              <div className="text-3xl font-bold text-blue-700 animate-pulse mb-6">

                🔍 AI is analyzing MRI...

              </div>

              <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">

                <div className="bg-blue-700 h-5 rounded-full animate-pulse w-3/4"></div>

              </div>

            </div>

          ) : (

            <>

              {/* RESULT CARDS */}
              <div className="grid md:grid-cols-3 gap-6 mb-10">

                {/* PREDICTION */}
                <div className="bg-red-50 border border-red-200 p-6 rounded-3xl">

                  <h2 className="text-lg text-slate-500 mb-3">

                    Prediction

                  </h2>

                  <p className="text-2xl font-bold text-red-600">

                    {result.prediction}

                  </p>

                </div>

                {/* CONFIDENCE */}
                <div className="bg-green-50 border border-green-200 p-6 rounded-3xl">

                  <h2 className="text-lg text-slate-500 mb-3">

                    Confidence

                  </h2>

                  <p className="text-2xl font-bold text-green-600">

                    {result.confidence}%

                  </p>

                </div>

                {/* RISK */}
                <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-3xl">

                  <h2 className="text-lg text-slate-500 mb-3">

                    Risk Level

                  </h2>

                  <p className="text-2xl font-bold text-yellow-600">

                    {result.risk}

                  </p>

                </div>

              </div>

              {/* HEATMAP */}
              <div className="bg-white border border-blue-100 rounded-3xl shadow-lg p-8 mb-10">

                <h2 className="text-3xl font-bold text-blue-900 mb-6">

                  Attention Heatmap

                </h2>

                <div className="h-[350px] rounded-3xl bg-gradient-to-r from-red-100 via-yellow-100 to-blue-100 flex items-center justify-center">

                  <p className="text-2xl font-bold text-red-500">

                    AI Brain Region Visualization

                  </p>

                </div>

              </div>

              {/* AI RECOMMENDATION */}
              <div className="bg-blue-50 border border-blue-200 p-8 rounded-3xl mb-10">

                <h2 className="text-2xl font-bold text-blue-900 mb-4">

                  AI Recommendation

                </h2>

                <p className="text-slate-700 leading-relaxed text-lg">

                  The AI model detected possible
                  neurological patterns associated
                  with Parkinson disease.
                  Further clinical evaluation and
                  neurological consultation are
                  recommended.

                </p>

              </div>

              {/* DOWNLOAD BUTTON */}
              <div className="text-center">

                <button
                  onClick={downloadReport}
                  className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg transition"
                >

                  Download MRI Report

                </button>

              </div>

            </>

          )}

        </div>

      </div>

    </div>

  );
}

export default Prediction;