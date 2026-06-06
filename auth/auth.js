// Sign up function

function signupUser() {
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let newUser = {
        username,
        email,
        password,
        role
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");
    window.location.href = "login.html";
}

// Login Function

function loginUser() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let foundUser = users.find(user =>
    user.email === email && user.password === password
  );

  if (!foundUser) {
    alert("Invalid credentials");
    return;
  }

  // Save session
  localStorage.setItem("currentUser", JSON.stringify(foundUser));

  alert("Login successful!");

  // ROLE BASED REDIRECT
  if (foundUser.role === "procurement_officer") {
    window.location.href = "../assets/pages/dashboard.html";
  }
  else if (foundUser.role === "vendor") {
    window.location.href = "../pages/vendors.html";
  }
  else if (foundUser.role === "manager") {
    window.location.href = "../pages/approvals.html";
  }
  else {
    window.location.href = "../assets/pages/dashboard.html";
  }
}

let user = JSON.parse(localStorage.getItem("currentUser"));

if (!user) {
  window.location.href = "auth/login.html";
}