
/* =====================================
   FRANKLINE AI STUDIO
   MAIN JAVASCRIPT
===================================== */

"use strict";

// Open the video creation workspace
function openCreator() {
    window.location.href = "creator.html";
}

// Check that the page has loaded
document.addEventListener("DOMContentLoaded", function () {

    console.log("Frankline AI Studio initialized.");

    // Highlight the selected navigation item
    const navigationItems = document.querySelectorAll(".nav-item");

    navigationItems.forEach(function (item) {

        item.addEventListener("click", function (event) {

            const destination = item.getAttribute("href");

            if (destination === "#") {
                event.preventDefault();

                navigationItems.forEach(function (nav) {
                    nav.classList.remove("active");
                });

                item.classList.add("active");
            }

        });

    });

});
