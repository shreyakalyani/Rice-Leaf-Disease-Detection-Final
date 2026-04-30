import React, { useState } from "react";
import axios from "axios";

function Detect() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    const formData = new FormData();

    formData.append("image", image);
    formData.append("model", "efficientnetb4");

    const res = await axios.post(
      "http://localhost:5000/api/detect",
      formData
    );

    setResult(res.data);
  };

  return (
    <div>
      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button onClick={handleUpload}>Predict</button>

      {result && (
        <div>
          <h2>Disease: {result.disease}</h2>
          <h2>Confidence: {result.confidence}%</h2>
        </div>
      )}
    </div>
  );
}

export default Detect;