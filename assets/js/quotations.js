let rfqs = JSON.parse(localStorage.getItem("rfqs")) || [];
let quotations = JSON.parse(localStorage.getItem("quotations")) || [];

// LOAD RFQs INTO DROPDOWN
window.onload = function () {
    loadRFQs();
    renderQuotations();
};

function loadRFQs() {
    let select = document.getElementById("rfqSelect");

    rfqs.forEach(rfq => {
        let option = document.createElement("option");
        option.value = rfq.id;
        option.text = rfq.title;
        select.appendChild(option);
    });
}

// SUBMIT QUOTATION
function submitQuotation() {

    let rfqId = document.getElementById("rfqSelect").value;
    let price = document.getElementById("price").value;
    let delivery = document.getElementById("delivery").value;
    let notes = document.getElementById("notes").value;
    addLog(`Quotation submitted for ${rfqId}`);

    let quotation = {
        rfqId,
        price: parseFloat(price),
        delivery,
        notes,
        status: "Submitted"
    };

    quotations.push(quotation);
    localStorage.setItem("quotations", JSON.stringify(quotations));

    alert("Quotation submitted!");
    renderQuotations();
}

// SHOW QUOTATIONS
function renderQuotations() {

    let table = document.getElementById("quotationTable");
    table.innerHTML = "";

    quotations.forEach(q => {

        table.innerHTML += `
      <tr>
        <td>${q.rfqId}</td>
        <td>₹${q.price}</td>
        <td>${q.delivery} days</td>
        <td><span class="badge bg-info">${q.status}</span></td>
      </tr>
    `;
    });
}