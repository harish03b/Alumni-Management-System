document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("createEventForm");
    const popupModal = document.getElementById("popupModal");
    const popupMessage = document.getElementById("popupMessage");
    const closeBtn = document.querySelector("#popupModal .close");

    const openModal = (message) => {
        if (popupMessage) popupMessage.textContent = message;
        if (popupModal) popupModal.classList.add("is-open");
    };

    const closeModal = () => {
        if (popupModal) popupModal.classList.remove("is-open");
    };

    if (closeBtn) {
        closeBtn.addEventListener("click", closeModal);
    }

    window.addEventListener("click", (event) => {
        if (event.target === popupModal) {
            closeModal();
        }
    });

    if (!form) return;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const title = document.getElementById("title").value.trim();
        const type = document.getElementById("type").value.trim();
        const mode = document.getElementById("mode").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        if (!title || !type || !mode || !date || !time) {
            alert("Please fill in all fields.");
            return;
        }

        try {
            const response = await fetch("/api/events", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({ title, type, mode, date, time })
            });

            if (response.status === 401) {
                alert("Please log in first to create an event.");
                window.location.href = "/login";
                return;
            }

            const result = await response.json().catch(() => ({}));

            if (response.status === 201) {
                openModal("Event Created Successfully!");
                form.reset();
            } else {
                alert(result.message || "An error occurred while creating the event.");
            }
        } catch (error) {
            console.error("Error submitting event:", error);
            alert("An error occurred while submitting the event.");
        }
    });
});
