let quotations =
    JSON.parse(localStorage.getItem("quotations")) || [];

window.onload = function () {

    loadStatusChart();
    loadSpendingChart();
};

function loadStatusChart() {

    let approved =
        quotations.filter(q =>
            q.status === "Approved"
        ).length;

    let rejected =
        quotations.filter(q =>
            q.status === "Rejected"
        ).length;

    let pending =
        quotations.filter(q =>
            q.status === "Submitted"
        ).length;

    new Chart(
        document.getElementById("statusChart"),
        {
            type: "pie",

            data: {
                labels: [
                    "Approved",
                    "Rejected",
                    "Pending"
                ],

                datasets: [{
                    data: [
                        approved,
                        rejected,
                        pending
                    ]
                }]
            }
        }
    );
}

function loadSpendingChart() {

    let approved =
        quotations.filter(q =>
            q.status === "Approved"
        );

    let labels = [];
    let values = [];

    approved.forEach((q, index) => {

        labels.push(
            "PO " + (index + 1)
        );

        values.push(q.price);
    });

    new Chart(
        document.getElementById("spendingChart"),
        {
            type: "bar",

            data: {
                labels: labels,

                datasets: [{
                    label: "Amount",

                    data: values
                }]
            }
        }
    );
}