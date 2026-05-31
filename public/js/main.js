// ======================
// EVENTORA FRONTEND JS
// ======================

document.addEventListener("DOMContentLoaded", () => {

    // CONFIRM DELETE EVENT
    const deleteLinks = document.querySelectorAll(".delete-btn");

    deleteLinks.forEach(link => {
        link.addEventListener("click", (e) => {

            const confirmDelete = confirm("Are you sure you want to delete this item?");

            if (!confirmDelete) {
                e.preventDefault();
            }

        });
    });


    // BOOKING FORM VALIDATION (basic safety check)
    const bookingForm = document.querySelector("form[action^='/book/']");

    if (bookingForm) {

        bookingForm.addEventListener("submit", (e) => {

            const ticketsInput = bookingForm.querySelector("input[name='tickets']");

            if (ticketsInput && Number(ticketsInput.value) <= 0) {

                alert("Tickets must be at least 1");
                e.preventDefault();

            }

        });

    }


    // SIMPLE NAV ACTIVE STATE (optional UX improvement)
    const links = document.querySelectorAll(".nav-links a");

    links.forEach(link => {

        if (link.href === window.location.href) {
            link.style.color = "#60a5fa";
            link.style.fontWeight = "bold";
        }

    });

});