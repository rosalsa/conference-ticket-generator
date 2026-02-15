// Global Selectors
const mainForm = document.querySelector("#conf-registration");
const uploadInput = document.querySelector("#avatar-file");
const dropZone = document.querySelector("#avatar-zone");
const uiEmpty = document.querySelector("#ui-empty");
const uiSuccess = document.querySelector("#ui-success");
const previewImg = document.querySelector("#avatar-preview");

const MAX_SIZE = 500 * 1024;
let storedAvatarData = null;

// File Handling Logic
function processFile(file) {
    const feedback = document.querySelector("#avatar-feedback");
    const feedbackText = feedback.querySelector(".feedback-text");

    if (!file) return;

    if (file.size > MAX_SIZE) {
        feedbackText.textContent = "File too large. Please upload a photo under 500KB.";
        feedbackText.style.color = "var(--orange-500)";
        return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        storedAvatarData = reader.result;
        previewImg.src = reader.result;
        uiEmpty.classList.add("hidden");
        uiSuccess.classList.remove("hidden");
        feedbackText.textContent = "Upload your photo (JPG or PNG, max size: 500KB).";
        feedbackText.style.color = "";
    };
}

// Upload Listeners
dropZone.addEventListener("click", () => uploadInput.click());

uploadInput.addEventListener("change", (e) => processFile(e.target.files[0]));

dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.style.borderColor = "var(--n-0)";
});

dropZone.addEventListener("dragleave", () => {
    dropZone.style.borderColor = "";
});

dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.style.borderColor = "";
    processFile(e.dataTransfer.files[0]);
});

document.querySelector("#remove-avatar").onclick = (e) => {
    e.stopPropagation();
    storedAvatarData = null;
    uploadInput.value = "";
    uiEmpty.classList.remove("hidden");
    uiSuccess.classList.add("hidden");
};

// Form Submission & Validation
mainForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    let isFormValid = true;

    // Fields to check
    const validationMap = [
        { id: "reg-name", check: (v) => v.trim() !== "" },
        { id: "reg-email", check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
        { id: "reg-github", check: (v) => v.trim() !== "" }
    ];

    validationMap.forEach(field => {
        const input = document.getElementById(field.id);
        const error = input.nextElementSibling;
        const isValid = field.check(input.value);

        if (!isValid) {
            error.classList.remove("hidden");
            input.style.borderColor = "var(--orange-500)";
            isFormValid = false;
        } else {
            error.classList.add("hidden");
            input.style.borderColor = "";
        }
    });

    if (!storedAvatarData) {
        alert("Please upload an avatar first!");
        isFormValid = false;
    }

    if (isFormValid) {
        generateTicket();
    }
});

function generateTicket() {
    // Collect Data
    const name = document.getElementById("reg-name").value;
    const email = document.getElementById("reg-email").value;
    const github = document.getElementById("reg-github").value;

    // Populate Results
    document.getElementById("header-user-name").textContent = name;
    document.getElementById("header-user-email").textContent = email;
    document.getElementById("final-name").textContent = name;
    document.getElementById("final-github").textContent = github.startsWith('@') ? github : `@${github}`;
    document.getElementById("final-avatar").src = storedAvatarData;
    document.getElementById("final-serial").textContent = `#${Math.floor(Math.random() * 90000) + 10000}`;
    
    document.getElementById("live-date").textContent = new Date().toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric'
    });

    // Toggle Panels
    document.getElementById("panel-register").classList.add("hidden");
    document.getElementById("panel-ticket").classList.remove("hidden");
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}