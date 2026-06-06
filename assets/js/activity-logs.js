let logs =
JSON.parse(localStorage.getItem("logs")) || [];

window.onload = renderLogs;

function renderLogs(){

    let container =
    document.getElementById("activityContainer");

    container.innerHTML = "";

    logs.reverse().forEach(log=>{

        container.innerHTML += `
        <div class="timeline-card">

            <h6>${log.action}</h6>

            <small>${log.time}</small>

        </div>
        `;
    });
}