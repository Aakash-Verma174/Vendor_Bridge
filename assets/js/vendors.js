let vendors = JSON.parse(localStorage.getItem("vendors")) || [];

function addVendor() {

    let name = document.getElementById("vendorName").value;
    let gst = document.getElementById("vendorGST").value;
    let contact = document.getElementById("vendorContact").value;

    vendors.push({ name, gst, contact });

    localStorage.setItem("vendors", JSON.stringify(vendors));

    renderVendors();
}

function renderVendors() {

    let table = document.getElementById("vendorTable");
    table.innerHTML = "";

    vendors.forEach(v => {
        table.innerHTML += `
            <tr>
                <td>${v.name}</td>
                <td>${v.gst}</td>
                <td>${v.contact}</td>
            </tr>
        `;
    });
}

function filterVendors() {

    let value = document.getElementById("searchVendor").value.toLowerCase();

    let rows = document.querySelectorAll("#vendorTable tr");

    rows.forEach(row => {
        let text = row.innerText.toLowerCase();
        row.style.display = text.includes(value) ? "" : "none";
    });
}

window.onload = renderVendors;