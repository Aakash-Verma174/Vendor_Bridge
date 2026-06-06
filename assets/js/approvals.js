// let quotations =
//     JSON.parse(localStorage.getItem("quotations")) || [];

// window.onload = renderApprovals;

// function renderApprovals() {

//     let table =
//         document.getElementById("approvalTable");

//     table.innerHTML = "";

//     quotations.forEach((q, index) => {

//         table.innerHTML += `
//         <tr>
//             <td>${q.rfqId}</td>
//             <td>Vendor</td>
//             <td>₹${q.price}</td>
//             <td>${q.status}</td>

//             <td>

//                 <button
//                 class="btn btn-success btn-sm"
//                 onclick="approve(${index})">

//                 Approve
//                 </button>

//                 <button
//                 class="btn btn-danger btn-sm"
//                 onclick="reject(${index})">

//                 Reject
//                 </button>

//             </td>
//         </tr>
//         `;
//     });
// }

function approve(index) {

    addLog(`Quotation approved for ${quotations[index].rfqId}`);

    quotations[index].status =
        "Approved";

    localStorage.setItem(
        "quotations",
        JSON.stringify(quotations));

    renderApprovals();
}

function reject(index) {

    addLog(`Quotation rejected for ${quotations[index].rfqId}`);

    quotations[index].status =
        "Rejected";

    localStorage.setItem(
        "quotations",
        JSON.stringify(quotations));

    renderApprovals();
}

let approvals = JSON.parse(localStorage.getItem("approvals")) || [
    { id: 1, rfq: "Office Chairs", vendor: "ABC Ltd", status: "pending" },
    { id: 2, rfq: "Laptops", vendor: "Tech Solutions", status: "pending" }
];

function renderApprovals() {

    let container = document.getElementById("approvalList");
    container.innerHTML = "";

    approvals.forEach((item, index) => {

        container.innerHTML += `
            <div class="approval-card">

                <h3>${item.rfq}</h3>
                <p>Vendor: ${item.vendor}</p>

                <span class="status ${item.status}">
                    ${item.status.toUpperCase()}
                </span>

                <br><br>

                <button class="approve" onclick="approve(${index})">Approve</button>
                <button class="reject" onclick="reject(${index})">Reject</button>

            </div>
        `;
    });
}

function approve(index) {
    approvals[index].status = "approved";
    save();
}

function reject(index) {
    approvals[index].status = "rejected";
    save();
}

function save() {
    localStorage.setItem("approvals", JSON.stringify(approvals));
    renderApprovals();
}

renderApprovals();