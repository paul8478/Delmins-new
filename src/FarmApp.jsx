import Pill from "./Pill.jsx";
import { useState } from "react";
import scene from "./assets/agro.webp";
import "./farmapp.css";

/* put your app's download link here */
const DOWNLOAD_URL = "";

export default function FarmApp() {
  const [note, setNote] = useState("");
  const download = (e) => {
    if (DOWNLOAD_URL) return;
    e.preventDefault();
    setNote("The download link has not been added yet");
    clearTimeout(window.__dl);
    window.__dl = setTimeout(() => setNote(""), 2000);
  };

  return (
    <section className="farmapp" aria-labelledby="farmapp-title">
      <img src={scene} alt="A hand holding a phone with the AgroPulse app, in front of a farm with a red barn" />
      <div className="fa-copy">
        <span className="fa-pill">● Your Farm Connect One App</span>
        <h2 id="farmapp-title">Your Farm Connected<br />Instantly</h2>
        <p>AgroPulse links all your smart devices: soil sensors, tractors, <br />drones, feeders, and climate systems into one unified app.</p>
        <Pill tone="black" href={DOWNLOAD_URL || "#"} onClick={download}>Download Now</Pill>
      </div>
      <div className={"toast" + (note ? " on" : "")} role="status">{note}</div>
    </section>
  );
}
