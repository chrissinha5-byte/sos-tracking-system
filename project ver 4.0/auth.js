import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDAmvK51FrQ7hHj_XhwoM4WJznuMPaFd2o",
  authDomain: "sos-tracking-system.firebaseapp.com",
  projectId: "sos-tracking-system"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.login = () => {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => location.href = "dashboard.html")
    .catch(err => alert(err.message));
};

window.signup = () => {
  createUserWithEmailAndPassword(auth, email.value, password.value)
    .then(() => alert("Account created!"))
    .catch(err => alert(err.message));
};