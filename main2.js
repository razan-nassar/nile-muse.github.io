// --- 1. قائمة الـ 10 متاحف (تأكدي من وجود صور في المسارات دي) ---
// --- 1. قائمة الـ 10 متاحف كاملة ---
const museums = [
  {
    name: "Egyptian Museum . 30L.E",
    img: "../allimage/egyptian museum dark..jpeg",
  },

  {
    name: "Grand Egyptian Museum . 200L.E",
    img: "../allimage/great-egyptian-museum-dark.png",
  },

  {
    name: "National Museum of Egyptian Civilization . 100L.E",
    img: "../allimage/National Museum of Egyptian Civilization dark.jpg",
  },

  {
    name: "Museum of Islamic Art . 150L.E",
    img: "../allimage/Museum of Islamic Art dark.webp",
  },

  {
    name: "Royal Carriages Museum . 70L.E",
    img: "../allimage/Royal Carriages Museum dark.jpeg",
  },

  { name: "Coptic Museum . 180L.E", img: "../allimage/Coptic Museum dark.jpeg" },

  { name: "Luxor Museum . 155L.E", img: "../allimage/Luxer Museum dark.webp" },

  {
    name: "Mummification Museum . 210L.E",
    img: "../allimage/Mummification-Museum-dark.jpg",
  },

  { name: "Nubian Museum  . 50L.E", img: "../allimage/Nubian Museum dark.jpeg" },

  {
    name: "Port Said National Museum . 80L.E",
    img: "../allimage/Port Said National Museum.dark.jpeg",
  },
];

// --- 2. دوال التعامل مع البيانات (LocalStorage) ---
function getActiveUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

function saveActiveUser(data) {
    localStorage.setItem('currentUser', JSON.stringify(data));
}

// --- 3. حل مشكلة الـ Sign Up والتحويل للهوم ---
function handleSignUp(event) {
    if(event) event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;
    const confirmPass = document.getElementById('confirmPass').value;

    if (!name || !email || !pass) {
        alert("Please fill all fields!");
        return;
    }

    if (pass !== confirmPass) {
        alert("Passwords do not match!");
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: pass,
        bookings: [],
        visitedMuseums: []
    };

    saveActiveUser(newUser);
    alert("Account created! Welcome to Nile Muse.");

    // التحويل لصفحة الهوم (تأكدي من اسم الفولدر والملف)
    window.location.assign("../index.html"); 
}

// --- 4. حل مشكلة الـ Log In والتحويل للبروفايل ---
function handleLogin(event) {
    if(event) event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;
    const savedUser = getActiveUser();

    if (savedUser && savedUser.email === email && savedUser.password === pass) {
        alert("Login Successful!");
        window.location.assign("profile/profile.html");
    } else {
        alert("Invalid email or password!");
    }
}

// --- 5. حل مشكلة الـ Logout (يمسح كل حاجة) ---
function logout() {
    localStorage.removeItem('currentUser'); // مسح المستخدم تماماً
    alert("Logged out and session cleared.");
    window.location.assign("../index.html");
}

// --- 6. عرض الـ 10 متاحف في صفحة التذاكر ---
function renderTickets() {
    const container = document.getElementById('cards-container');
    if (!container) return;

    container.innerHTML = museums.map(m => `
        <div class="card">
            <img src="${m.img}" alt="${m.name}" style="width:100%; border-radius:8px;">
            <h3>${m.name}</h3>
            <button onclick="bookTicket('${m.name}')" class="book-btn">Book Now</button>
        </div>
    `).join('');
}

function bookTicket(museumName) {
    let userData = getActiveUser();

    if (!userData) {
        alert("Please Login first!");
        window.location.assign("index.html");
        return;
    }

    const newBooking = {
        museum: museumName,
        date: new Date().toLocaleDateString()
    };

    userData.bookings.push(newBooking);
    if (!userData.visitedMuseums.includes(museumName)) {
        userData.visitedMuseums.push(museumName);
    }

    saveActiveUser(userData);
    alert(`Success! ${museumName} added to your profile.`);
}

// --- 7. عرض البيانات في صفحة البروفايل ---
function displayProfileData() {
    const userData = getActiveUser();
    if (!userData) return;

    if (document.getElementById('userName')) document.getElementById('userName').innerText = userData.name;
    if (document.getElementById('userEmail')) document.getElementById('userEmail').innerText = userData.email;

    const list = document.getElementById('bookingsList');
    if (list) {
        list.innerHTML = userData.bookings.length === 0 
            ? "<li>No bookings yet.</li>" 
            : userData.bookings.slice().reverse().map(b => `<li> ${b.museum} - ${b.date}</li>`).join('');
    }

    const visited = document.getElementById('visitedMuseums');
    if (visited) {
        visited.innerHTML = userData.visitedMuseums.map(m => 
            `<div class="museum-item" style="border:1px solid #C5A059; padding:8px; margin:5px; border-radius:5px; display:inline-block;">${m}</div>`
        ).join('');
    }
}

// مسح الحجوزات فقط
function clearBookings() {
    let userData = getActiveUser();
    if (userData) {
        userData.bookings = [];
        userData.visitedMuseums = [];
        saveActiveUser(userData);
        location.reload();
    }
}

// تشغيل الوظائف عند التحميل
document.addEventListener('DOMContentLoaded', () => {
    renderTickets();
    displayProfileData();
});




