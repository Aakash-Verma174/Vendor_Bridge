function generateInvoice() {

    let no = document.getElementById("invoiceNo").value;
    let customer = document.getElementById("customer").value;
    let amount = parseFloat(document.getElementById("amount").value);
    let gst = parseFloat(document.getElementById("gst").value || 18);

    let gstAmount = (amount * gst) / 100;
    let total = amount + gstAmount;

    let box = document.getElementById("invoiceBox");

    box.innerHTML = `
        <div class="invoice">

            <h3>Invoice #${no}</h3>
            <p><b>Vendor:</b> ${customer}</p>

            <hr>

            <p>Amount: ₹${amount}</p>
            <p>GST (${gst}%): ₹${gstAmount}</p>

            <h3>Total: ₹${total}</h3>

            <button onclick="window.print()">Print Invoice</button>

        </div>
    `;
}