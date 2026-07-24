const API_URL = window.API_URL || "http://127.0.0.1:8000";

const form = document.getElementById("studentForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        age: parseInt(document.getElementById("age").value),
        skill: document.getElementById("skill").value,
        experience: parseInt(document.getElementById("experience").value)
    };

    const response = await fetch(`${API_URL}/evaluate`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();

    document.getElementById("result").innerHTML = `
        <h3>Evaluation Result</h3>
        <p><b>Score:</b> ${result.score}</p>
        <p><b>Recommendation:</b> ${result.recommendation}</p>
    `;
});