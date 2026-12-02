document.addEventListener("DOMContentLoaded", () => {
    initDonorForm();
    initAmountSelection();
    initPaymentForm();
    initBankTransferForm();
    initReceiptDownload();
});

function initDonorForm() {
    const donorForm = document.getElementById("donorForm");
    if (!donorForm) return;

    donorForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(donorForm);

        localStorage.setItem("firstName", (formData.get("firstName") || "").toString().trim());
        localStorage.setItem("lastName", (formData.get("lastName") || "").toString().trim());
        localStorage.setItem("email", (formData.get("email") || "").toString().trim());

        window.location.href = "/donations/amount";
    });
}

function initAmountSelection() {
    const options = document.querySelectorAll(".donation-option");
    const customAmountInput = document.getElementById("customAmount");
    const nextButton = document.getElementById("nextButton");

    if (!nextButton || !customAmountInput) return;

    let selectedAmount = null;

    options.forEach((option) => {
        option.addEventListener("click", () => {
            options.forEach((opt) => opt.classList.remove("active"));
            option.classList.add("active");
            selectedAmount = option.getAttribute("data-amount");
            customAmountInput.value = selectedAmount;
        });
    });

    nextButton.addEventListener("click", () => {
        const customValue = customAmountInput.value.trim();
        if (customValue) {
            selectedAmount = customValue;
        }

        if (!selectedAmount || Number.isNaN(Number(selectedAmount)) || Number(selectedAmount) <= 0) {
            alert("Please select or enter a valid donation amount.");
            return;
        }

        localStorage.setItem("donationAmount", selectedAmount);
        window.location.href = "/donations/payment";
    });
}

function initPaymentForm() {
    const paymentForm = document.getElementById("paymentForm");
    if (!paymentForm) return;

    paymentForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const checkedMethod = paymentForm.querySelector('input[name="paymentMethod"]:checked');
        const paymentMethod = checkedMethod ? checkedMethod.value : "Online Pay";

        await submitDonation(paymentMethod);
    });
}

function initBankTransferForm() {
    const bankForm = document.getElementById("bankTransferForm");
    const verifyBtn = document.getElementById("verifyBankBtn");

    if (verifyBtn) {
        verifyBtn.addEventListener("click", () => {
            const bankName = (document.getElementById("bankName")?.value || "").trim();
            const accountDetails = (document.getElementById("accountDetails")?.value || "").trim();
            const ifsc = (document.getElementById("ifsc")?.value || "").trim();

            if (!bankName || !accountDetails || !ifsc) {
                alert("Please enter bank name, account details, and IFSC to verify.");
                return;
            }
            alert("Bank details verified. Click Confirm & Pay to submit.");
        });
    }

    if (!bankForm) return;

    bankForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        await submitDonation("Bank Transfer");
    });
}

async function submitDonation(paymentMethod) {
    const firstName = localStorage.getItem("firstName");
    const lastName = localStorage.getItem("lastName");
    const email = localStorage.getItem("email");
    const amount = localStorage.getItem("donationAmount");

    if (!firstName || !lastName || !email || !amount) {
        alert("Please ensure donor details and amount are completed first.");
        window.location.href = "/donations";
        return;
    }

    try {
        const response = await fetch("/donate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                firstName,
                lastName,
                email,
                amount,
                paymentMethod,
                date: new Date().toISOString()
            })
        });

        if (!response.ok) {
            throw new Error("Server returned an error");
        }

        const data = await response.json();
        if (data.message && data.message.includes("Donation successful")) {
            localStorage.setItem("pdfPath", data.pdfPath);
            window.location.href = "/donations/success";
        } else {
            alert(`Unexpected response: ${data.message || "Unknown error"}`);
        }
    } catch (error) {
        console.error("Donation error:", error);
        alert("An error occurred while processing the donation. Please try again.");
    }
}

function initReceiptDownload() {
    const downloadLink = document.getElementById("downloadLink");
    if (!downloadLink) return;

    const pdfPath = localStorage.getItem("pdfPath");
    if (pdfPath) {
        downloadLink.href = pdfPath;
        downloadLink.setAttribute("download", "");
    } else {
        downloadLink.classList.add("is-hidden");
    }
}
