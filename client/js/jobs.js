document.addEventListener("DOMContentLoaded", () => {
    fetchJobs();

    const searchBtn = document.getElementById("search-button");
    const searchInput = document.getElementById("search-input");

    if (searchBtn && searchInput) {
        searchBtn.addEventListener("click", () => {
            fetchJobs(searchInput.value.trim());
        });

        searchInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                fetchJobs(searchInput.value.trim());
            }
        });
    }
});

async function fetchJobs(searchTerm = "") {
    const tableBody = document.getElementById("jobs-table-body");
    if (!tableBody) return;

    try {
        const response = await fetch("/jobs");
        if (!response.ok) {
            throw new Error("Failed to fetch jobs");
        }

        const jobs = await response.json();
        tableBody.innerHTML = "";

        const query = searchTerm.toLowerCase();
        const filteredJobs = jobs.filter((job) =>
            (job.jobTitle || "").toLowerCase().includes(query) ||
            (job.companyName || "").toLowerCase().includes(query) ||
            (job.jobLocation || "").toLowerCase().includes(query)
        );

        if (filteredJobs.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.colSpan = 7;
            cell.className = "no-results";
            cell.textContent = "No jobs found.";
            row.appendChild(cell);
            tableBody.appendChild(row);
            return;
        }

        filteredJobs.forEach((job) => {
            const row = document.createElement("tr");

            const fields = [
                job.jobTitle,
                job.companyName,
                job.jobLocation,
                job.jobDescription,
                job.contactPerson,
                job.contactEmail
            ];

            fields.forEach((value) => {
                const td = document.createElement("td");
                td.textContent = value || "-";
                row.appendChild(td);
            });

            const actionTd = document.createElement("td");
            const applyLink = document.createElement("a");
            applyLink.className = "btn btn-primary";
            applyLink.textContent = "Apply";
            const params = new URLSearchParams({
                jobTitle: job.jobTitle || "",
                company: job.companyName || ""
            });
            applyLink.href = `/jobs-board/apply?${params.toString()}`;
            actionTd.appendChild(applyLink);
            row.appendChild(actionTd);

            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error fetching jobs:", error);
        tableBody.innerHTML = "";
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 7;
        cell.className = "error-message";
        cell.textContent = "An error occurred while fetching job listings.";
        row.appendChild(cell);
        tableBody.appendChild(row);
    }
}
