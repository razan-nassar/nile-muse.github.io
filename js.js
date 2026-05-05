
function searchMuseum(event) {
  event.preventDefault();

  let input = document.querySelector(".search").value.toLowerCase().trim();
  let result = document.getElementById("result");

  let egyptian = { name: "Egyptian Museum", id: "egyptian" };
  let grand = { name: "Grand Egyptian Museum", id: "grand" };
  let islamic = { name: "Islamic Museum", id: "islamic" };
  let national = {
    name: "National Museum of Egyptian Civilization",
    id: "national",
  };
  let royal = { name: "Royal Carriages Museum", id: "royal" };
  let luxor = { name: "Luxor Museum", id: "luxor" };
  let nubian = { name: "Nubian Museum", id: "nubian" };
  let portSaid = { name: "Port Said National Museum", id: "portSaid" };
  let mummification = { name: "Mummification Museum", id: "mummification" };
  let coptic = { name: "Coptic Museum", id: "coptic" };

  let output = [];

  // 🔹 Egyptian أو Museum → كل النتائج
  if (input === "egyptian" || input === "museum") {
    output = [
      egyptian,
      grand,
      islamic,
      national,
      royal,
      luxor,
      nubian,
      portSaid,
      mummification,
      coptic,
    ];
  }

  // 🔹 Islamic
  else if (input === "islamic" || input === "islamic museum") {
    output = [islamic];
  }

  // 🔹 Grand Egyptian Museum
  else if (input === "grand" || input === "grand egyptian museum") {
    output = [grand];
  }

  // 🔹 National Museum of Egyptian Civilization
  else if (
    input === "national" ||
    input === "national museum of egyptian civilization"
  ) {
    output = [national];
  }

  // 🔹 Royal Carriages Museum
  else if (input === "royal" || input === "royal carriages museum") {
    output = [royal];
  }

  // 🔹 Luxor Museum
  else if (input === "luxor" || input === "luxor museum") {
    output = [luxor];
  }

  // 🔹 Nubian Museum
  else if (input === "nubian") {
    output = [nubian];
  }

  // 🔹 Port Said National Museum
  else if (input === "port said" || input === "port said national museum") {
    output = [portSaid];
  }

  // 🔹 Mummification Museum
  else if (input === "mummification") {
    output = [mummification];
  }

  // 🔹 Coptic Museum
  else if (input === "coptic") {
    output = [coptic];
  }

  // ❌ لا نتائج
  else {
    result.innerHTML = "<p>No results</p>";
    return;
  }

  // 🔥 عرض النتائج
  result.innerHTML = output
    .map(
      (item) =>
        `<a href="../details/details.html#${item.id}" target="_blank">${item.name}</a>`,
    )
    .join("");
}

/* 🔴 زر الدارك */
const toggleBtn = document.getElementById("dark-mode");

function updateImages(theme) {
  // بنجيب كل الصور اللي المفروض تتغير
  const allImages = document.querySelectorAll("img[data-dark-src]");

  allImages.forEach((img) => {
    if (!img.getAttribute("data-light-src")) {
      img.setAttribute("data-light-src", img.getAttribute("src"));
    }
    const darkSrc = img.getAttribute("data-dark-src");
    const lightSrc = img.getAttribute("data-light-src");

    img.src = theme === "dark" && darkSrc ? darkSrc : lightSrc;
  });
}

// 1. الدالة اللي بتشغل الثيم وتغير الأتريبيوت
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  updateImages(theme);
}

// 2. أول ما أي صفحة تفتح (Load)
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

// 3. لما ندوس على الزرار
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    let currentTheme = document.documentElement.getAttribute("data-theme");
    let newTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", newTheme); // بنسيف الاختيار
    applyTheme(newTheme); // بنطبق الاختيار فوراً
  });
}

/////

////

function playOnce() {
  audio.play();
  document.removeEventListener("click", playOnce);
}
document.addEventListener("click", playOnce);

// ticket
// جافا زياد وسما
// الكاردز بتاعت زياد متعدلة 
/*// --- 1. قائمة الـ 10 متاحف كاملة ---
const museums = [
    { id: 1, name: "The Egyptian Museum", location: "Tahrir Square", image: "../m1.jpg" },
    { id: 2, name: "Grand Egyptian Museum", location: "Giza Pyramids", image: "../m2.jpg" },
    { id: 3, name: "National Museum of Civilization", location: "Fustat", image: "../m3.jpg" },
    { id: 4, name: "Islamic Art Museum", location: "Bab Al-Khalq", image: "../m4.jpg" },
    { id: 5, name: "Luxor Museum", location: "Luxor City", image: "../m5.jpg" },
    { id: 6, name: "Nubian Museum", location: "Aswan", image: "../m6.jpg" },
    { id: 7, name: "Alexandria National Museum", location: "Alexandria", image: "../m7.jpg" },
    { id: 8, name: "Gayer-Anderson Museum", location: "Sayyida Zeinab", image: "../m8.jpg" },
    { id: 9, name: "Abdeen Palace Museum", location: "Cairo", image: "../m9.jpg" },
    { id: 10, name: "Coptic Museum", location: "Old Cairo", image: "../m10.jpg" }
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
    window.location.assign("../home/home.html"); 
}

// --- 4. حل مشكلة الـ Log In والتحويل للبروفايل ---
function handleLogin(event) {
    if(event) event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;
    const savedUser = getActiveUser();

    if (savedUser && savedUser.email === email && savedUser.password === pass) {
        alert("Login Successful!");
        window.location.assign("../profile/profile.html");
    } else {
        alert("Invalid email or password!");
    }
}

// --- 5. حل مشكلة الـ Logout (يمسح كل حاجة) ---
function logout() {
    localStorage.removeItem('currentUser'); // مسح المستخدم تماماً
    alert("Logged out and session cleared.");
    window.location.assign("../login/login.html");
}

// --- 6. عرض الـ 10 متاحف في صفحة التذاكر ---
function renderTickets() {
    const container = document.getElementById('cards-container');
    if (!container) return;

    container.innerHTML = museums.map(m => `
        <div class="card">
            <img src="${m.image}" alt="${m.name}" style="width:100%; border-radius:8px;">
            <h3>${m.name}</h3>
            <p>${m.location}</p>
            <button onclick="bookTicket('${m.name}')" class="book-btn">Book Now</button>
        </div>
    `).join('');
}

function bookTicket(museumName) {
    let userData = getActiveUser();

    if (!userData) {
        alert("Please Login first!");
        window.location.assign("../login/login.html");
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
            : userData.bookings.slice().reverse().map(b => `<li>✅ ${b.museum} - ${b.date}</li>`).join('');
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

const container = document.getElementById("cards-container");

places.forEach((place) => {
  const card = document.createElement("div");

  card.className = "card";

  card.innerHTML = `

 <img src="${place.img}" alt="${place.name}" style="width:100%">
 <h3>${place.name}</h3>
 <button onclick="bookTicket('${place.name}', '${place.img}')">Book Ticket</button>
 `;

  container.appendChild(card);
});

function bookTicket(museumName, museumImg) {
  let userData = JSON.parse(localStorage.getItem("user")); // لو مفيش يوزر، هنكريت واحد عشان التجربة تشتغل فوراً

  if (!userData) {
    userData = {
      name: "Sama",

      email: "sama@gmail.com",

      photo: "images/profile-avatar.jpeg",

      bookings: [],

      visitedMuseums: [],
    };
  }

  const date = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  userData.bookings.push(`${museumName} - ${date}`);

  const isAlreadyVisited = userData.visitedMuseums.find(
    (m) => m.name === museumName,
  );

  if (!isAlreadyVisited) {
    userData.visitedMuseums.push({ name: museumName, img: museumImg });
  }

  localStorage.setItem("user", JSON.stringify(userData));

  alert(`Ticket for ${museumName} booked!`);
}
*/
