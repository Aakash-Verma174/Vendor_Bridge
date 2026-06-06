let quotations =
    JSON.parse(localStorage.getItem("quotations")) || [];

window.onload = function () {

    let table =
        document.getElementById("poTable");

    let approved =
        quotations.filter(
            q => q.status === "Approved"
        );

    approved.forEach((q, index) => {

        table.innerHTML += `
<tr>

<td>PO${1000 + index}</td>

<td>${q.rfqId}</td>

<td>₹${q.price}</td>

</tr>
`;

    });

}