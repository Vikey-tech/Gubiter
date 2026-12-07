// ==================================================
// GUBITER THEME SYSTEM
// ==================================================

const themeButton = document.getElementById("themeButton");
const themeMenu = document.getElementById("themeMenu");
const themeOptions = document.querySelectorAll(".theme-option");
const accountMenuButton = document.getElementById("accountMenuButton");
const accountMenu = document.getElementById("accountMenu");

if (accountMenuButton && accountMenu) {
    accountMenuButton.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = accountMenu.classList.toggle("open");
        accountMenuButton.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
        if (!accountMenuButton.contains(event.target) && !accountMenu.contains(event.target)) {
            accountMenu.classList.remove("open");
            accountMenuButton.setAttribute("aria-expanded", "false");
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && accountMenu.classList.contains("open")) {
            accountMenu.classList.remove("open");
            accountMenuButton.setAttribute("aria-expanded", "false");
            accountMenuButton.focus();
        }
    });
}


// Make sure the theme system exists on the page

if (themeButton && themeMenu) {

    // Open theme menu

    themeButton.addEventListener("click", function (event) {

        event.stopPropagation();

        themeMenu.classList.toggle("open");

    });


    // Change theme

    themeOptions.forEach(function (option) {

        option.addEventListener("click", function () {

            const selectedTheme = option.dataset.theme;

            document.documentElement.setAttribute(
                "data-theme",
                selectedTheme
            );

            try { localStorage.setItem("gubiter-theme", selectedTheme); } catch { /* Theme still works without persistence. */ }

            themeMenu.classList.remove("open");

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", function (event) {

        if (
            !themeButton.contains(event.target) &&
            !themeMenu.contains(event.target)
        ) {

            themeMenu.classList.remove("open");

        }

    });

}


// ==================================================
// LOAD SAVED THEME
// ==================================================

let savedTheme;
try { savedTheme = localStorage.getItem("gubiter-theme"); } catch { /* Use the default when storage is blocked. */ }

if (["light", "dark", "brown", "blue", "oxblood"].includes(savedTheme)) {

    document.documentElement.setAttribute(
        "data-theme",
        savedTheme
    );

} else {

    document.documentElement.setAttribute(
        "data-theme",
        "dark"
    );

}
if (themeButton && themeMenu) {
    themeButton.setAttribute('aria-controls', 'themeMenu');
    themeButton.setAttribute('aria-expanded', 'false');
    new MutationObserver(() => {
        themeButton.setAttribute('aria-expanded', String(themeMenu.classList.contains('open')));
    }).observe(themeMenu, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && themeMenu.classList.contains('open')) {
            themeMenu.classList.remove('open');
            themeButton.focus();
        }
    });
}
