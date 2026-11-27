const modalOverlay = document.getElementById("modal-overlay");
const sidebar = document.getElementById("sidebar");

const modalMap = {
    "modal-wear-resistant-btn": "modal-wear-resistant",
    "modal-thermal-barrier-btn": "modal-thermal-barrier",
    "modal-antifriction-btn": "modal-antifriction",
    "modal-heat-resistant-btn": "modal-heat-resistant",
    "modal-corrosion-resistant-btn": "modal-corrosion-resistant",
    "modal-electrically-conductive-btn": "modal-electrically-conductive",
};

const coatingModals = document.querySelectorAll(".coating-modal");

let lastFocused = null;

function openModal(id) {
    lastFocused = document.activeElement;
    closeModal(false);
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.style.display = "block";
    modalOverlay.style.display = "block";
    disableScroll();
    const closeBtn = modal.querySelector(".modal-x, .modal-close-btn");
    if (closeBtn) closeBtn.focus();
}

function closeModal(restoreFocus = true) {
    const wasOpen = Array.from(coatingModals).some((m) => m.style.display === "block");
    coatingModals.forEach((modal) => {
        modal.style.display = "none";
    });
    modalOverlay.style.display = "none";
    if (sidebar) sidebar.classList.remove("open");
    enableScroll();
    if (restoreFocus && wasOpen && lastFocused && lastFocused.focus) {
        lastFocused.focus();
        lastFocused = null;
    }
}

Object.keys(modalMap).forEach((btnId) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener("click", () => openModal(modalMap[btnId]));
});

modalOverlay.addEventListener("click", () => closeModal());

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal());
});

document.querySelectorAll(".submit-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        closeModal();
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
});

function disableScroll() {
    document.body.style.overflow = "hidden";
}

function enableScroll() {
    document.body.style.overflow = "";
}
