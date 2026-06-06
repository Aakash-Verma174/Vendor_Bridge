// Load vendors from localStorage
let vendors = JSON.parse(localStorage.getItem("vendors")) || [];

// Add Vendor
function addVendor() {

    const name = document.getElementById("vendorName").value.trim();
    const gst = document.getElementById("vendorGST").value.trim();
    const contact = document.getElementById("vendorContact").value.trim();

    if (!name || !gst || !contact) {
        alert("Please fill all fields");
        return;
    }

    const vendor = {
        id: Date.now(),
        name,
        gst,
        contact
    };

    vendors.push(vendor);

    localStorage.setItem("vendors", JSON.stringify(vendors));

    document.getElementById("vendorName").value = "";
    document.getElementById("vendorGST").value = "";
    document.getElementById("vendorContact").value = "";

    renderVendors();
}

// Render Vendor Table
function renderVendors() {

    const table = document.getElementById("vendorTable");

    if (!table) return;

    table.innerHTML = "";

    vendors.forEach(vendor => {

        table.innerHTML += `
            <tr>
                <td>${vendor.name}</td>
                <td>${vendor.gst}</td>
                <td>${vendor.contact}</td>

                <td>
                    <button onclick="generateInvoice()">
                        Invoice
                    </button>

                    <button onclick="deleteVendor(${vendor.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

// Search Vendor
function filterVendors() {

    const search = document
        .getElementById("searchVendor")
        .value
        .toLowerCase();

    const rows = document.querySelectorAll("#vendorTable tr");

    rows.forEach(row => {

        const text = row.textContent.toLowerCase();

        row.style.display =
            text.includes(search)
                ? ""
                : "none";
    });
}

// Delete Vendor
function deleteVendor(id) {

    const confirmDelete = confirm(
        "Delete this vendor?"
    );

    if (!confirmDelete) return;

    vendors = vendors.filter(
        vendor => vendor.id !== id
    );

    localStorage.setItem(
        "vendors",
        JSON.stringify(vendors)
    );

    renderVendors();
}

// Go To Invoice Page
function generateInvoice() {

    window.location.href = "../pages/invoice.html";
}

// Initial Load
renderVendors();