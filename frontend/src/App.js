import React, { useState, useRef, useEffect } from "react";
import Webcam from "react-webcam";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function App() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState([28.6139, 77.2090]); // default Delhi
  const webcamRef = useRef(null);

  // 👇 is URL ko tumhare teammates ke backend API ke hisaab se change karna hoga
  const API_URL = "http://127.0.0.1:5000/detect";

  const captureAndDetect = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setLoading(true);
    try {
      const res = await axios.post(API_URL, { image: imageSrc });
      setResult(res.data.object);
    } catch (err) {
      console.error(err);
      setResult("❌ Error connecting to API");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition([pos.coords.latitude, pos.coords.longitude]);
        },
        (err) => console.error(err)
      );
    }
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>🚀 Object Detection + GPS Prototype</h1>

      {/* Webcam */}
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        style={{ width: "400px", borderRadius: "10px" }}
      />
      <br />
      <button
        onClick={captureAndDetect}
        style={{ marginTop: "10px", padding: "10px 20px", fontSize: "16px" }}
      >
        {loading ? "Detecting..." : "Detect Object"}
      </button>

      <p style={{ fontSize: "18px", marginTop: "10px" }}>
        {result ? `Result: ${result}` : "No detection yet"}
      </p>

      {/* GPS Map */}
      <h2>🗺 GPS Navigation</h2>
      <MapContainer
        center={position}
        zoom={15}
        style={{ height: "400px", width: "100%", marginTop: "20px" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={position}>
          <Popup>📍 You are here</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default App;
