/* =========================================================
   SIVA PORTFOLIO JAVASCRIPT
========================================================= */


/* =========================================================
   THEME SWITCHER
========================================================= */

const themeButton =
    document.getElementById("theme-toggle");


if (themeButton) {

    themeButton.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "light-theme"
            );


            const lightMode =
                document.body.classList.contains(
                    "light-theme"
                );


            themeButton.textContent =
                lightMode
                    ? "☀"
                    : "◐";


            themeButton.setAttribute(
                "aria-label",
                lightMode
                    ? "Switch to dark theme"
                    : "Switch to light theme"
            );

        }
    );

}


/* =========================================================
   MOUSE GLOW
========================================================= */

const cursorGlow =
    document.querySelector(
        ".cursor-glow"
    );


if (cursorGlow) {

    document.addEventListener(
        "pointermove",
        (event) => {

            cursorGlow.style.left =
                `${event.clientX}px`;

            cursorGlow.style.top =
                `${event.clientY}px`;

        }
    );

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach(
    (element) => {

        observer.observe(
            element
        );

    }
);