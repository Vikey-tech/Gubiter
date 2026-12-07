// Accessible tabs for the signed-in profile. This only switches local panels.
(() => {
    'use strict';
    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
    const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length || !panels.length) return;

    const activate = (selectedIndex, moveFocus = true) => {
        tabs.forEach((tab, index) => {
            const selected = index === selectedIndex;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
            const panel = document.getElementById(tab.getAttribute('aria-controls'));
            if (panel) panel.hidden = !selected;
        });
        if (moveFocus) tabs[selectedIndex].focus();
    };

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => activate(index, false));
        tab.addEventListener('keydown', (event) => {
            let nextIndex;
            if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
            if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
            if (event.key === 'Home') nextIndex = 0;
            if (event.key === 'End') nextIndex = tabs.length - 1;
            if (nextIndex === undefined) return;
            event.preventDefault();
            activate(nextIndex);
        });
    });

    const form = document.getElementById('profileForm');
    if (form) {
        form.addEventListener('submit', () => {
            // The existing auth handler owns saving; keep the editor open so its
            // success or error message and field values stay visible.
        });
    }
})();
