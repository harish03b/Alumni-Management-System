document.addEventListener("DOMContentLoaded", () => {
    const subtitle = document.getElementById("applyingForSubtitle");
    const params = new URLSearchParams(window.location.search);
    const jobTitle = params.get("jobTitle");
    const company = params.get("company");

    if (subtitle && jobTitle) {
        subtitle.textContent = company
            ? `Applying for ${jobTitle} at ${company}`
            : `Applying for ${jobTitle}`;
    }

    const form = document.getElementById("job-apply-form");
    const statusBanner = document.getElementById("jobApplyStatus");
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
            const response = await fetch("/jobapply", {
                method: "POST",
                body: formData
            });
            const result = await response.json().catch(() => ({}));

            if (response.ok) {
                showStatus(result.message || "Application submitted successfully!");
                form.reset();
            } else {
                showStatus(result.message || "Unable to submit application.", true);
            }
        } catch (error) {
            console.error("Error submitting application:", error);
            showStatus("An error occurred while submitting your application.", true);
        }
    });
});
