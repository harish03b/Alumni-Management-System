document.addEventListener("DOMContentLoaded", async () => {
    const heading = document.getElementById("profileUserHeading");
    const meta = document.getElementById("profileUserMeta");
    const loginBtn = document.getElementById("profileLoginBtn");
    const signupBtn = document.getElementById("profileSignupBtn");
    const logoutBtn = document.getElementById("profileLogoutBtn");
    const form = document.getElementById("privacySettingsForm");
    const banner = document.getElementById("privacyStatusBanner");

    const savedVisibility = localStorage.getItem("alumniPrivacyVisibility");
    if (savedVisibility && form) {
        const targetRadio = form.querySelector(`input[name="visibility"][value="${savedVisibility}"]`);
        if (targetRadio) {
            targetRadio.checked = true;
        }
    }

    try {
        const res = await fetch("/api/auth/me", { credentials: "same-origin" });
        if (res.ok) {
            const data = await res.json();
            if (data.authenticated && data.user) {
                if (heading) heading.textContent = data.user.username;
                if (meta) meta.textContent = `Signed in as ${data.user.role || "member"}`;
                if (loginBtn) loginBtn.classList.add("is-hidden");
                if (signupBtn) signupBtn.classList.add("is-hidden");
                if (logoutBtn) logoutBtn.classList.remove("is-hidden");
            }
        }
    } catch (error) {
        console.error("Failed to fetch profile session:", error);
    }

    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const selected = form.querySelector('input[name="visibility"]:checked');
            if (!selected) return;

            localStorage.setItem("alumniPrivacyVisibility", selected.value);
            if (banner) {
                banner.textContent = `Privacy preference saved (${selected.value}).`;
                banner.classList.add("is-visible");
            }
        });
    }
});
