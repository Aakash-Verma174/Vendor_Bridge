let quotations = JSON.parse(localStorage.getItem("quotations")) || [];
let rfqs = JSON.parse(localStorage.getItem("rfqs")) || [];

window.onload = function () {
    loadRFQs();
};

function loadRFQs() {

    let select = document.getElementById("rfqCompare");

    rfqs.forEach(rfq => {
        let option = document.createElement("option");
        option.value = rfq.id;
        option.text = rfq.title;
        select.appendChild(option);
    });
}

// LOAD COMPARISON
function loadComparison() {

    let rfqId = document.getElementById("rfqCompare").value;
    let table = document.getElementById("compareTable");

    let filtered = quotations.filter(q => q.rfqId === rfqId);

    if (filtered.length === 0) {
        table.innerHTML = "<tr><td colspan='4'>No quotations yet</td></tr>";
        return;
    }

    let minPrice = Math.min(...filtered.map(q => q.price));

    table.innerHTML = "";

    filtered.forEach(q => {

        let recommendation = q.price === minPrice
            ? "🏆 Best Price"
            : "—";

        table.innerHTML += `
      <tr>
        <td>Vendor</td>
        <td>₹${q.price}</td>
        <td>${q.delivery} days</td>
        <td>${recommendation}</td>
      </tr>
    `;
    });
}   