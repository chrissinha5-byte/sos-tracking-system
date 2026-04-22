import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getDatabase, ref, push
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDAmvK51FrQ7hHj_XhwoM4WJznuMPaFd2o",
  databaseURL: "https://sos-tracking-system-default-rtdb.asia-southeast1.firebasedatabase.app",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

window.sendQuickSOS = () => {
  navigator.geolocation.getCurrentPosition((p) => {
    push(ref(db, "quick_sos"), {
      lat: p.coords.latitude,
      lng: p.coords.longitude,
      time: Date.now()
    });
    alert("🚨 QUICK SOS SENT!");
  });
};