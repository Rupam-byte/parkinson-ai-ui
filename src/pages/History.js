import { useEffect, useState } from "react";

function History() {

  const [history, setHistory] =
    useState([]);

  const [search, setSearch] =
    useState("");

  // LOAD HISTORY
  useEffect(() => {

    const savedHistory =
      JSON.parse(
        localStorage.getItem(
          "predictionHistory"
        )
      ) || [];

    setHistory(savedHistory);

  }, []);

  // FILTER SEARCH
  const filteredHistory =
    history.filter((item) =>
      item.fileName
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (

    <div className="min-h-screen bg-[#edf4ff] p-8">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-10">

          <h1 className="text-5xl font-bold text-blue-900 mb-3">

            MRI Prediction History

          </h1>

          <p className="text-slate-500 text-lg">

            View all previous MRI
            analysis reports

          </p>

        </div>

        {/* SEARCH */}
        <div className="mb-8">

          <input
            type="text"
            placeholder="Search MRI file..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full p-4 rounded-2xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        {/* EMPTY */}
        {filteredHistory.length === 0 ? (

          <div className="bg-white rounded-3xl shadow-xl p-20 text-center">

            <h2 className="text-3xl font-bold text-slate-600 mb-3">

              No MRI History Found

            </h2>

            <p className="text-slate-500">

              Upload and analyze MRI
              scans to see history here.

            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredHistory.map(
              (item, index) => (

                <div
                  key={index}
                  className="bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100"
                >

                  {/* MRI IMAGE */}
                  {item.preview && (

                    <img
                      src={item.preview}
                      alt="MRI"
                      className="w-full h-56 object-cover"
                    />

                  )}

                  {/* CONTENT */}
                  <div className="p-6">

                    <h2 className="text-xl font-bold text-slate-800 mb-3">

                      {item.fileName}

                    </h2>

                    <div className="space-y-3">

                      <div className="bg-red-50 p-3 rounded-xl">

                        <p className="text-sm text-slate-500">

                          Prediction

                        </p>

                        <p className="font-bold text-red-600">

                          {item.prediction}

                        </p>

                      </div>

                      <div className="bg-green-50 p-3 rounded-xl">

                        <p className="text-sm text-slate-500">

                          Confidence

                        </p>

                        <p className="font-bold text-green-600">

                          {item.confidence}%

                        </p>

                      </div>

                      <div className="bg-yellow-50 p-3 rounded-xl">

                        <p className="text-sm text-slate-500">

                          Risk Level

                        </p>

                        <p className="font-bold text-yellow-600">

                          {item.risk}

                        </p>

                      </div>

                      <div className="bg-blue-50 p-3 rounded-xl">

                        <p className="text-sm text-slate-500">

                          Scan Date

                        </p>

                        <p className="font-bold text-blue-700">

                          {item.uploadDate}

                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </div>

  );
}

export default History;