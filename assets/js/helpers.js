function addLog(action) {

    let logs =
        JSON.parse(localStorage.getItem("logs")) || [];

    logs.push({

        action: action,

        time: new Date().toLocaleString()

    });

    localStorage.setItem(
        "logs",
        JSON.stringify(logs)
    );
}