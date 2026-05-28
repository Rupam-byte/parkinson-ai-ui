const API_URL = "http://localhost:5000/predict";

export const uploadMRIForPrediction = async (file) => {

  const formData = new FormData();

  formData.append("mri", file);

  try {

    const response = await fetch(API_URL, {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    return data;

  } catch (error) {

    console.error("Prediction API Error:", error);

    return {
      success: false,
      message: "Server Error"
    };

  }

};