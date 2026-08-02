import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    doc,
    getDoc,
    collection,
    addDoc,
    getDocs,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// ==========================
// HTML Elements
// ==========================

const welcomeUser = document.getElementById("welcomeUser");
const userEmail = document.getElementById("userEmail");

const logoutBtn = document.getElementById("logoutBtn");

const locationBtn = document.getElementById("locationBtn");

const sosBtn = document.getElementById("sosBtn");

const policeBtn = document.getElementById("policeBtn");

const saveContact = document.getElementById("saveContact");

const contactName = document.getElementById("contactName");

const contactNumber = document.getElementById("contactNumber");

const contactList = document.getElementById("contactList");

const historyTable = document.getElementById("historyTable");

const result = document.getElementById("result");

let currentUser = null;

// ==========================
// Login Check
// ==========================

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    currentUser = user;

    const docRef = doc(db, "users", user.uid);

    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {

        const data = docSnap.data();

        welcomeUser.innerHTML = `Welcome, ${data.name} 👋`;

        userEmail.innerHTML = data.email;

    }

    loadContacts();

    loadHistory();

});

// ==========================
// Logout
// ==========================

logoutBtn.addEventListener("click", async () => {

    await signOut(auth);

});

// ==========================
// Live Location
// ==========================

locationBtn.addEventListener("click", () => {

    navigator.geolocation.getCurrentPosition((position) => {

        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        const mapLink =
            `https://www.google.com/maps?q=${lat},${lng}`;

        result.innerHTML = `
            <b>Latitude:</b> ${lat}<br>
            <b>Longitude:</b> ${lng}
        `;

        document.getElementById("mapFrame").src =
            `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;

    });

});

// ==========================
// SOS
// ==========================

sosBtn.addEventListener("click", async () => {

    if (!navigator.geolocation) {
        alert("Geolocation is not supported.");
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {

        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        const mapLink =
            `https://www.google.com/maps?q=${latitude},${longitude}`;

        // Save SOS history
        await addDoc(
            collection(db, "users", currentUser.uid, "history"),
            {
                latitude,
                longitude,
                date: new Date().toLocaleDateString(),
                time: new Date().toLocaleTimeString()
            }
        );

        // Get first emergency contact
        const snapshot = await getDocs(
            collection(db, "users", currentUser.uid, "contacts")
        );

        if (snapshot.empty) {
            alert("Please add an emergency contact first.");
            return;
        }

        const contact = snapshot.docs[0].data();

        // Remove spaces and + sign
        let phone = contact.number.replace(/\s+/g, "").replace("+", "");

        // Add India code if user entered only 10 digits
        if (phone.length === 10) {
            phone = "91" + phone;
        }

        const message = `🚨 WOMEN SAFETY ALERT 🚨

I need immediate help.

📍 My Live Location:
${mapLink}

Please reach me immediately.`;

        const whatsappURL =
            `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

        loadHistory();

    });

});

// ==========================
// Save Contact
// ==========================

saveContact.addEventListener("click", async () => {

    if (contactName.value == "" || contactNumber.value == "") {

        alert("Fill all fields");

        return;

    }

    await addDoc(
        collection(db, "users", currentUser.uid, "contacts"),
        {

            name: contactName.value,

            number: contactNumber.value

        }

    );

    contactName.value = "";

    contactNumber.value = "";

    loadContacts();

});

// ==========================
// Load Contacts
// ==========================

async function loadContacts() {

    contactList.innerHTML = "";

    const snapshot = await getDocs(
        collection(db, "users", currentUser.uid, "contacts")
    );

    snapshot.forEach((docSnap) => {

        const data = docSnap.data();

        const div = document.createElement("div");

        div.className = "contact-item";

        div.innerHTML = `

            <div>

                <b>${data.name}</b><br>

                ${data.number}

            </div>

            <button class="delete-btn">

                Delete

            </button>

        `;

        div.querySelector("button").onclick = async () => {

            await deleteDoc(docSnap.ref);

            loadContacts();

        };

        contactList.appendChild(div);

    });

}

// ==========================
// Emergency History
// ==========================

async function loadHistory() {

    historyTable.innerHTML = "";

    const snapshot = await getDocs(
        collection(db, "users", currentUser.uid, "history")
    );

    snapshot.forEach((docSnap) => {

        const data = docSnap.data();

        historyTable.innerHTML += `

            <tr>

                <td>${data.date}</td>

                <td>${data.time}</td>

                <td>

                    <a target="_blank"
                    href="https://www.google.com/maps?q=${data.latitude},${data.longitude}">

                    View

                    </a>

                </td>

            </tr>

        `;

    });

}

// ==========================
// Nearby Police
// ==========================

policeBtn.addEventListener("click", () => {

    navigator.geolocation.getCurrentPosition((position) => {

        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        window.open(
            `https://www.google.com/maps/search/police+station/@${lat},${lng},15z`,
            "_blank"
        );

    });

});