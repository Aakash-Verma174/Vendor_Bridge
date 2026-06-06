document.addEventListener("DOMContentLoaded", () => {

  // Load Sidebar
  fetch("components/sidebar.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("sidebar").innerHTML = data;
    });

  // Load Navbar
  fetch("components/navbar.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("navbar").innerHTML = data;
    });

});

let user = JSON.parse(localStorage.getItem("currentUser"));

if (user) {
  document.getElementById("username").innerText = user.username;
}

loadNotifications();

function loadNotifications() {

  let logs =
    JSON.parse(localStorage.getItem("logs")) || [];

  let list =
    document.getElementById("notificationList");

  list.innerHTML = "";

  logs.slice(-5).reverse().forEach(log => {

    list.innerHTML += `
        <li class="list-group-item">

            ${log.action}

        </li>
        `;
  });
}

loadDashboardStats();

function loadDashboardStats() {

  let rfqs =
    JSON.parse(localStorage.getItem("rfqs")) || [];

  let quotations =
    JSON.parse(localStorage.getItem("quotations")) || [];

  document.getElementById("rfqCount")
    .innerText = rfqs.length;

  document.getElementById("approvalCount")
    .innerText =
    quotations.filter(q =>
      q.status === "Submitted"
    ).length;

  document.getElementById("poCount")
    .innerText =
    quotations.filter(q =>
      q.status === "Approved"
    ).length;

  document.getElementById("invoiceCount")
    .innerText =
    quotations.filter(q =>
      q.status === "Approved"
    ).length;
}

function showSection(id){

    let sections = document.querySelectorAll(".section");

    sections.forEach(sec => {
        sec.style.display = "none";
    });

    document.getElementById(id).style.display = "block";

    // Load analytics charts only when needed
    if(id === "analytics"){
        setTimeout(() => {
            loadCharts();
        }, 100);
    }

    // Load map when needed (if you already added this)
    if(id === "map"){
        setTimeout(() => {
            initMap();
        }, 100);
    }
}

// AUTO OPEN DASHBOARD ON LOAD
window.onload = function(){

    showSection("dashboard");

    let name = localStorage.getItem("username");
    let email = localStorage.getItem("email");

    if(name){
        document.getElementById("adminName").innerText = name;
    }

    if(email){
        document.getElementById("adminEmail").innerText = email;
    }
};


function addAlert(data){

    let container = document.getElementById("alertList");

    let card = document.createElement("div");
    card.className = "alert-card";

    card.innerHTML = `
        <h3> &Contact Diractory</h3>
        <p><b>User:</b> ${data.name}</p>
        <p><b>Location:</b> ${data.location}</p>
        <p><b>Time:</b> ${data.time}</p>

        <span class="status pending">PENDING</span>
    `;

    container.prepend(card);
}


