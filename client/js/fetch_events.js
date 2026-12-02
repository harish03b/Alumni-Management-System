document.addEventListener("DOMContentLoaded", () => {
    fetchEvents();

    const closeBtn = document.querySelector("#popupModal .close");
    if (closeBtn) {
        closeBtn.addEventListener("click", closePopup);
    }

    window.addEventListener("click", (event) => {
        const popupModal = document.getElementById("popupModal");
        if (event.target === popupModal) {
            closePopup();
        }
    });
});

async function fetchEvents() {
    const eventsList = document.getElementById("eventsList");
    if (!eventsList) return;

    try {
        const response = await fetch("/api/events");
        if (!response.ok) {
            throw new Error(`An error occurred: ${response.statusText}`);
        }
        const events = await response.json();
        displayEvents(events);
    } catch (error) {
        console.error("Error fetching events:", error);
        eventsList.innerHTML = "";
        const li = document.createElement("li");
        li.className = "error-message";
        li.textContent = "Error loading events. Please try again later.";
        eventsList.appendChild(li);
    }
}

function displayEvents(events) {
    const eventsList = document.getElementById("eventsList");
    eventsList.innerHTML = "";

    if (!Array.isArray(events) || events.length === 0) {
        const li = document.createElement("li");
        li.className = "no-results";
        li.textContent = "No upcoming events.";
        eventsList.appendChild(li);
        return;
    }

    events.forEach((event) => {
        const eventItem = document.createElement("li");
        eventItem.className = "event-item";

        const eventContainer = document.createElement("div");
        eventContainer.className = "event-container";

        const eventDetails = document.createElement("div");
        eventDetails.className = "event-details";

        const title = document.createElement("h3");
        title.textContent = event.title;

        const type = document.createElement("p");
        type.textContent = `Type: ${event.type}`;

        const mode = document.createElement("p");
        mode.textContent = `Mode: ${capitalizeFirstLetter(event.mode || "")}`;

        const date = document.createElement("p");
        const eventDate = new Date(event.date);
        date.textContent = `Date: ${eventDate.toLocaleDateString()}`;

        const time = document.createElement("p");
        time.textContent = `Time: ${event.time}`;

        eventDetails.appendChild(title);
        eventDetails.appendChild(type);
        eventDetails.appendChild(mode);
        eventDetails.appendChild(date);
        eventDetails.appendChild(time);

        const registerButton = document.createElement("button");
        registerButton.type = "button";
        registerButton.textContent = "Register";
        registerButton.className = "btn btn-primary";
        registerButton.addEventListener("click", () => registerForEvent(event._id));

        eventContainer.appendChild(eventDetails);
        eventContainer.appendChild(registerButton);
        eventItem.appendChild(eventContainer);
        eventsList.appendChild(eventItem);
    });
}

async function registerForEvent(eventId) {
    try {
        const response = await fetch("/api/events/register", {
            method: "POST",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ eventId })
        });

        const result = await response.json().catch(() => ({}));

        if (response.status === 401) {
            alert("Please log in to register for events.");
            window.location.href = "/login";
            return;
        }

        if (response.ok) {
            showPopup(result.message || "Successfully Registered!");
        } else {
            alert(result.message || "An error occurred during registration.");
        }
    } catch (error) {
        console.error("Error registering for event:", error);
        alert("An error occurred while registering for the event.");
    }
}

function showPopup(message) {
    const popupModal = document.getElementById("popupModal");
    const popupMessage = document.getElementById("popupMessage");

    if (popupMessage) popupMessage.textContent = message;
    if (popupModal) popupModal.classList.add("is-open");
}

function closePopup() {
    const popupModal = document.getElementById("popupModal");
    if (popupModal) popupModal.classList.remove("is-open");
}

function capitalizeFirstLetter(str) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
}
