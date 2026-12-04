/* =========================================
   MOBILE MENU
========================================== */

const menuBtn =
    document.getElementById("menuBtn");

const nav =
    document.querySelector("nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("open");

});


/* Close menu after clicking a link */

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

    });

});


/* ==========================================
   MODAL
========================================== */

const modal =
    document.getElementById("modal");

const modalTitle =
    document.getElementById("modalTitle");

const modalText =
    document.getElementById("modalText");

const closeModal =
    document.getElementById("closeModal");

const modalButton =
    document.getElementById("modalButton");


/* ==========================================
   CARD BUTTONS
========================================== */

const cardButtons =
    document.querySelectorAll(".card-button");


cardButtons.forEach(button => {

    button.addEventListener("click", () => {

        const title =
            button.getAttribute("data-title");

        const text =
            button.getAttribute("data-text");

        modalTitle.textContent = title;

        modalText.textContent = text;

        modal.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


/* ==========================================
   CLOSE MODAL
========================================== */

function closeTheModal() {

    modal.classList.remove("show");

    document.body.style.overflow = "";

}


closeModal.addEventListener(
    "click",
    closeTheModal
);

modalButton.addEventListener(
    "click",
    closeTheModal
);


/* ==========================================
   CLICK OUTSIDE MODAL
========================================== */

modal.addEventListener("click", event => {

    if (event.target === modal) {

        closeTheModal();

    }

});


/* ==========================================
   ESCAPE KEY
========================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeTheModal();

        nav.classList.remove("open");

    }

});
