document.addEventListener("DOMContentLoaded", async () => {
    const tableBody = document.querySelector("#mentors-table tbody");
    if (!tableBody) return;

    try {
        const response = await fetch("/mentors");
        if (!response.ok) {
            throw new Error("Failed to fetch mentors data");
        }

        const mentors = await response.json();
        tableBody.innerHTML = "";

        if (!Array.isArray(mentors) || mentors.length === 0) {
            const row = document.createElement("tr");
            const td = document.createElement("td");
            td.colSpan = 10;
            td.className = "no-results";
            td.textContent = "No mentors registered yet. Be the first to apply!";
            row.appendChild(td);
            tableBody.appendChild(row);
            return;
        }

        mentors.forEach((mentor) => {
            const row = document.createElement("tr");
            const values = [
                mentor.fullName,
                mentor.email,
                mentor.phone,
                mentor.graduationYear,
                mentor.expertise,
                mentor.mentorshipMethod,
                mentor.availability,
                mentor.goals,
                mentor.comments
            ];

            values.forEach((val) => {
                const td = document.createElement("td");
                td.textContent = val || "-";
                row.appendChild(td);
            });

            const actionTd = document.createElement("td");
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "btn btn-primary";
            btn.textContent = "Register";
            btn.addEventListener("click", () => {
                btn.textContent = "Registered";
                btn.disabled = true;
                alert(`Registration successfully completed for ${mentor.fullName}!`);
            });
            actionTd.appendChild(btn);
            row.appendChild(actionTd);

            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error fetching mentor data:", error);
        const row = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 10;
        td.className = "error-message";
        td.textContent = "Failed to load mentor data.";
        row.appendChild(td);
        tableBody.appendChild(row);
    }
});
