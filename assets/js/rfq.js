let rfqs = JSON.parse(localStorage.getItem("rfqs")) || [];

// LOAD ON START
window.onload = function () {
    renderRFQ();
};

// CREATE RFQ
function createRFQ() {

    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;
    let quantity = document.getElementById("quantity").value;
    let deadline = document.getElementById("deadline").value;
    let vendors = document.getElementById("vendors").value;
    addLog(`RFQ ${title} created`);

    if (!title || !quantity || !deadline) {
        alert("Please fill required fields");
        return;
    }

    let rfq = {
        id: "RFQ" + Date.now(),
        title,
        description,
        quantity,
        deadline,
        vendors,
        status: "Active"
    };

    rfqs.push(rfq);
    localStorage.setItem("rfqs", JSON.stringify(rfqs));

    clearForm();
    renderRFQ();
}

// CLEAR FORM
function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("deadline").value = "";
    document.getElementById("vendors").value = "";
}

// RENDER TABLE
function renderRFQ() {

    let table = document.getElementById("rfqTable");
    table.innerHTML = "";

    rfqs.forEach((r, index) => {

        table.innerHTML += `
      <tr>
        <td>${r.id}</td>
        <td>${r.title}</td>
        <td>${r.quantity}</td>
        <td>${r.deadline}</td>
        <td><span class="badge bg-primary">${r.status}</span></td>
        <td>
          <button class="btn btn-sm btn-danger" onclick="deleteRFQ(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;
    });
}

// DELETE RFQ
function deleteRFQ(index) {
    rfqs.splice(index, 1);
    localStorage.setItem("rfqs", JSON.stringify(rfqs));
    renderRFQ();
}