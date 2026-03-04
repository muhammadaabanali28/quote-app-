
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
   apiKey: "AIzaSyB56-erGC3gHYHCUOvCb7e7-O0U_Mwevdg",
    authDomain: "quote-app-5fb9e.firebaseapp.com",
    projectId: "quote-app-5fb9e",
    storageBucket: "quote-app-5fb9e.firebasestorage.app",
    messagingSenderId: "139629628600",
    appId: "1:139629628600:web:98cbd93cee9789b211b84d"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ADD QUOTE
window.addQuote = async function () {
  const text = document.getElementById("quoteText").value;
  const author = document.getElementById("quoteAuthor").value;

  if (!text || !author) {
    alert("Fill all fields");
    return;
  }

  await addDoc(collection(db, "quotes"), {
    text: text,
    author: author,
    createdAt: new Date()
  });

  loadQuotes();
};

// LOAD QUOTES
async function loadQuotes() {
  const snapshot = await getDocs(collection(db, "quotes"));
  const container = document.getElementById("quotesContainer");
  container.innerHTML = "";

  snapshot.forEach((docItem) => {
    const data = docItem.data();

    container.innerHTML += `
      <div class="quote-card">
        <p>"${data.text}"</p>
        <small>- ${data.author}</small>
        <br>
        <button onclick="deleteQuote('${docItem.id}')">Delete</button>
      </div>
    `;
  });
}

// DELETE QUOTE
window.deleteQuote = async function (id) {
  await deleteDoc(doc(db, "quotes", id));
  loadQuotes();
};

// Initial Load
loadQuotes();
