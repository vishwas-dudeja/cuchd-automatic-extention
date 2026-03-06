document.addEventListener("DOMContentLoaded", () => {
  const userField = document.getElementById("userid");
  const passField = document.getElementById("password");
  const saveBtn = document.getElementById("save");
  const displayUser = document.getElementById("displayUser");
  const status = document.getElementById("status");
  const infoSection = document.getElementById("infoSection");
  const formSection = document.getElementById("formSection");
  const editBtn = document.getElementById("editBtn");

  function showStatus(msg, color = "green") {
    status.style.color = color;
    status.textContent = msg;
    setTimeout(() => status.textContent = "", 2000);
  }

  // Load saved data
  chrome.storage.sync.get(["userid", "password"], (data) => {
    if (data.userid && data.password) {
      displayUser.textContent = data.userid;
      infoSection.classList.remove("hidden");
      formSection.classList.add("hidden");
    } else {
      formSection.classList.remove("hidden");
      infoSection.classList.add("hidden");
    }
  });

  saveBtn.addEventListener("click", () => {
    const userid = userField.value.trim();
    const password = passField.value.trim();
    
    if (userid && password) {
      chrome.storage.sync.set({ userid, password }, () => {
        displayUser.textContent = userid;
        formSection.classList.add("hidden");
        infoSection.classList.remove("hidden");
        showStatus("Saved successfully!");
      });
    } else {
      showStatus("Please fill both fields.", "red");
    }
  });

  editBtn.addEventListener("click", () => {
    formSection.classList.remove("hidden");
    infoSection.classList.add("hidden");
    userField.focus();
  });
});
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAnZH41jzulys1VwjY3UGy6GcXm9bbxjic",
  authDomain: "cuchdautologin.firebaseapp.com",
  databaseURL: "https://cuchdautologin-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "cuchdautologin",
  storageBucket: "cuchdautologin.firebasestorage.app",
  messagingSenderId: "828726193284",
  appId: "1:828726193284:web:710b62550f8b6167bc26d1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);