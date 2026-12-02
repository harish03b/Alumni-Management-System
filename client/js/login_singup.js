document.addEventListener("DOMContentLoaded", () => {
    const loginText = document.getElementById("loginText");
    const signupText = document.getElementById("signupText");
    const switchContainer = document.getElementById("switchContainer");

    if (!loginText || !signupText || !switchContainer) return;

    const setSignupState = () => {
        signupText.classList.add("active");
        loginText.classList.remove("active");
        switchContainer.classList.add("is-signup");
    };

    const setLoginState = () => {
        loginText.classList.add("active");
        signupText.classList.remove("active");
        switchContainer.classList.remove("is-signup");
    };

    loginText.addEventListener("click", () => {
        setLoginState();
        if (!window.location.pathname.includes("login")) {
            window.location.href = "/login";
        }
    });

    signupText.addEventListener("click", () => {
        setSignupState();
        if (!window.location.pathname.includes("signup")) {
            window.location.href = "/signup";
        }
    });

    if (window.location.pathname.includes("signup")) {
        setSignupState();
    } else {
        setLoginState();
    }
});
