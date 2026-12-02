document.addEventListener("DOMContentLoaded", async () => {
    const userContainer = document.getElementById("all-users");
    const form = document.getElementById("location-search-form");
    const resetBtn = document.getElementById("resetDirectoryBtn");

    if (!userContainer) return;

    const renderUsers = (users) => {
        userContainer.innerHTML = "";
        if (!Array.isArray(users) || users.length === 0) {
            const row = document.createElement("tr");
            const td = document.createElement("td");
            td.colSpan = 5;
            td.className = "no-results";
            td.textContent = "No matching alumni or members found.";
            row.appendChild(td);
            userContainer.appendChild(row);
            return;
        }

        users.forEach((user) => {
            const row = document.createElement("tr");
            [user.firstName, user.lastName, user.userType, user.email, user.address].forEach((val) => {
                const td = document.createElement("td");
                td.textContent = val || "-";
                row.appendChild(td);
            });
            userContainer.appendChild(row);
        });
    };

    const renderError = (message) => {
        userContainer.innerHTML = "";
        const row = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 5;
        td.className = "error-message";
        td.textContent = message;
        row.appendChild(td);
        userContainer.appendChild(row);
    };

    const fetchAllUsers = async () => {
        try {
            const response = await fetch("/all-users");
            if (!response.ok) {
                renderError("Failed to fetch user data.");
                return;
            }
            const users = await response.json();
            renderUsers(users);
        } catch (error) {
            console.error("Error fetching users:", error);
            renderError("An error occurred while fetching user data.");
        }
    };

    await fetchAllUsers();

    if (form) {
        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            const locationsearch = (document.getElementById("locationsearch")?.value || "").trim();
            const companysearch = (document.getElementById("companysearch")?.value || "").trim();

            try {
                const response = await fetch("/search", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ locationsearch, companysearch })
                });

                if (response.ok) {
                    const results = await response.json();
                    renderUsers(results);
                } else {
                    renderError("No users found matching your search.");
                }
            } catch (error) {
                console.error("Error searching users:", error);
                renderError("Error occurred while fetching search results.");
            }
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener("click", async () => {
            if (form) form.reset();
            await fetchAllUsers();
        });
    }
});
