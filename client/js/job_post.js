document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("job-posting-form");
    const statusBanner = document.getElementById("postJobStatus");

    if (!form) return;

    const showStatus = (message, isError = false) => {
        if (!statusBanner) return;
        statusBanner.textContent = message;
        statusBanner.classList.remove("status-banner--success", "status-banner--error");
        statusBanner.classList.add(
            "is-visible",
            isError ? "status-banner--error" : "status-banner--success"
        );
    };

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const formData = new FormData(form);

        try {
            const response = await fetch("/postjob", {
                method: "POST",
                headers: {
                    Accept: "application/json"
                },
                body: formData
            });

            if (response.status === 401) {
                showStatus("Please log in first to post a job. Redirecting to login...", true);
                setTimeout(() => {
                    window.location.href = "/login";
                }, 1200);
                return;
            }

            if (response.ok) {
                showStatus("Job posted successfully!");
                form.reset();
            } else {
                const result = await response.json().catch(() => ({}));
                showStatus(result.message || "Failed to post job.", true);
            }
        } catch (error) {
            console.error("Error posting job:", error);
            showStatus("An error occurred while posting the job.", true);
        }
    });
});
