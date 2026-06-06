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