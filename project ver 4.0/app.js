import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  getDatabase, ref, set, push, onValue
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyDAmvK51FrQ7hHj_XhwoM4WJznuMPaFd2o",
  authDomain: "sos-tracking-system.firebaseapp.com",
  databaseURL: "https://sos-tracking-system-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "sos-tracking-system"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

let user;

// ENSURE LOGGED IN
onAuthStateChanged(auth, (u) => {
  if (!u) location.href = "index.html";
  user = u;
  loadContacts();
  initMap();
});

// PROFILE SAVE
window.saveProfile = () => {
  set(ref(db, "users/" + user.uid + "/profile"), {
    name: name.value,
    phone: phone.value
  });
};

// ADD CONTACT
window.addContact = () => {
  if (!contact.value) return;
  push(ref(db, "users/" + user.uid + "/contacts"), {
    phone: contact.value
  });
  contact.value = "";
  loadContacts();
};

// LOAD CONTACTS
function loadContacts() {
  onValue(ref(db, "users/" + user.uid + "/contacts"), (snap) => {
    list.innerHTML = "";
    snap.forEach(c => {
      list.innerHTML += `<div class='contact-item'>${c.val().phone}</div>`;
    });
  });
}

// SEND SOS
window.sendSOS = () => {
  navigator.geolocation.getCurrentPosition((p) => {
    push(ref(db, "sos"), {
      uid: user.uid,
      lat: p.coords.latitude,
      lng: p.coords.longitude,
      time: Date.now()
    });
    alert("SOS SENT!");
  });
};

// MAP
let map;
function initMap() {
  map = L.map('map').setView([20.0, 78.0], 5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

  navigator.geolocation.getCurrentPosition((p) => {
    L.marker([p.coords.latitude, p.coords.longitude]).addTo(map);
    map.setView([p.coords.latitude, p.coords.longitude], 14);
  });
}