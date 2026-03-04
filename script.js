import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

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

    document.getElementById("quoteText").value = "";
    document.getElementById("quoteAuthor").value = "";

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
                <div class="quote-text">"${data.text}"</div>
                <div class="quote-author">— ${data.author}</div>
                <button onclick="deleteQuote('${docItem.id}')">Delete</button>
                <button onclick="editQuote('${docItem.id}', '${data.text}', '${data.author}')">Edit</button>
            </div>
        `;
    });
}

// DELETE QUOTE
window.deleteQuote = async function (id) {
    await deleteDoc(doc(db, "quotes", id));
    loadQuotes();
};

// EDIT QUOTE
window.editQuote = async function (id, oldText, oldAuthor) {
    const newText = prompt("Edit Quote Text:", oldText);
    const newAuthor = prompt("Edit Author Name:", oldAuthor);

    if (newText !== null && newAuthor !== null) {
        await updateDoc(doc(db, "quotes", id), {
            text: newText,
            author: newAuthor
        });
        loadQuotes();
    }
};

// INITIAL LOAD
loadQuotes();