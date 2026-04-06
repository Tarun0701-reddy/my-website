// Switch Tabs
function showForm(formType) {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const tabs = document.querySelectorAll(".tab");

  tabs.forEach(tab => tab.classList.remove("active"));

  if (formType === "login") {
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
    tabs[0].classList.add("active");
  } else {
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
    tabs[1].classList.add("active");
  }
}

// Simple Login Validation
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Login successful (demo)");
});

// Signup Validation (reuse logic)
document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const password = document.getElementById("password");
  const password2 = document.getElementById("password2");

  if (password.value.length < 6) {
    alert("Password must be at least 6 characters");
  } else if (password.value !== password2.value) {
    alert("Passwords do not match");
  } else {
    alert("Signup successful (demo)");
  }
});