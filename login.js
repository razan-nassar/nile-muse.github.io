// Function for Sign Up
/*function handleSignUp(e) {
  const nameEl = document.getElementById("name");
  const emailEl = document.getElementById("email");
  const passEl = document.getElementById("pass");
  const confirmEl = document.getElementById("confirmPass"); // اتعدلت هنا لـ f

  // التأكد إن العناصر موجودة عشان الـ Error ميرجعش تاني
  if (!nameEl || !emailEl || !passEl || !confirmEl) {
    alert("Error: Some fields are missing in HTML. Please check your IDs.");
    return;
  }

  const nameVal = nameEl.value;
  const emailVal = emailEl.value;
  const passVal = passEl.value;
  const confirmVal = confirmEl.value;

  if (passVal !== confirmVal) {
    alert("Passwords do not match!");
    return;
  }

  // حفظ البيانات في المتصفح
  localStorage.setItem("storedName", nameVal);
  localStorage.setItem("storedEmail", emailVal);
  localStorage.setItem("storedPass", passVal);

  alert("Registration successful! Email saved: " + emailVal);
  window.location.href = "index.html";
}

// Function for Login
function handleLogin(e) {
  const emailEl = document.getElementById("loginEmail");
  const passEl = document.getElementById("loginPass");

  if (!emailEl || !passEl) {
    alert("Error: Login fields not found.");
    return;
  }

  const emailInput = emailEl.value;
  const passInput = passEl.value;

  const savedEmail = localStorage.getItem("storedEmail");
  const savedPass = localStorage.getItem("storedPass");

  if (
    emailInput === savedEmail &&
    passInput === savedPass &&
    savedEmail !== null
  ) {
    alert("Welcome back!");
    window.location.href = "profile.html";
  } else {
    alert("Login failed! Invalid email or password.");
  }
}*/
