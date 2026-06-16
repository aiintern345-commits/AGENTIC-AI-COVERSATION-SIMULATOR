document.getElementById("agentForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    const output = document.getElementById("output");

    output.textContent = "Sending request...";

    try {

        const response = await fetch(
            "https://n8n-production-eef3a.up.railway.app/webhook-test/5b9a1016-f733-4f87-be73-34c56c047beb",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    scenario: document.getElementById("scenario").value
                })
            }
        );

        console.log("Status:", response.status);

        const text = await response.text();

        console.log("Response:", text);

        output.textContent = text;

    } catch (error) {

        console.error(error);

        output.textContent =
            "ERROR: " + error.message;
    }

});