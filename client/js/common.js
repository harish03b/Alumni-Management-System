document.addEventListener("DOMContentLoaded", async () => {
    const homeBanner = document.getElementById("homeStatusBanner");
    if (homeBanner) {
        const params = new URLSearchParams(window.location.search);
        if (params.get("message") === "login-success") {
            homeBanner.textContent = "Login successful! Welcome back to the Alumni Network.";
            homeBanner.classList.add("is-visible");
        }
    }

    const navProfileLink = document.getElementById("navProfileLink");
    const navAuthLabel = document.getElementById("navAuthLabel");

    try {
        const response = await fetch("/api/auth/me", {
            credentials: "same-origin"
        });
        if (!response.ok) return;

        const data = await response.json();
        window.__alumniSession = data;

        if (data.authenticated && data.user) {
            if (navAuthLabel) {
                navAuthLabel.textContent = data.user.username;
            }
            if (navProfileLink) {
                navProfileLink.setAttribute("href", "/profile");
            }
        } else {
            if (navAuthLabel) {
                navAuthLabel.textContent = "Login";
            }
            if (navProfileLink && !window.location.pathname.includes("profile")) {
                navProfileLink.setAttribute("href", "/login");
            }
        }
    } catch (error) {
        console.error("Unable to check auth status:", error);
    }
});
