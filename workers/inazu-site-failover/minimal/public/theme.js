// From Uiverse.io by Galahhad - https://uiverse.io/Galahhad/strong-squid-82
// MIT License, Copyright (c) https://youtu.be/S6T6hrc8cQo, Galahhad (Galahad)

(() => {
    const system = matchMedia('(prefers-color-scheme: dark)');
    const root = document.documentElement;
    let preference;
    try {
        const saved = localStorage.getItem('inazu.theme');
        if (saved === 'dark' || saved === 'light') preference = saved;
    } catch {
        // Storage may be disabled.
    }

    function applyTheme() {
        root.dataset.theme = preference ?? (system.matches ? 'dark' : 'light');
    }

    applyTheme();
    document.addEventListener('DOMContentLoaded', () => {
        const toggle = document.querySelector('.theme-switch__checkbox');
        function sync() {
            applyTheme();
            toggle.checked = root.dataset.theme === 'dark';
        }
        sync();
        toggle.parentElement.hidden = false;
        system.addEventListener('change', sync);
        toggle.addEventListener('change', () => {
            preference = toggle.checked ? 'dark' : 'light';
            applyTheme();
            try {
                localStorage.setItem('inazu.theme', preference);
            } catch {
                // Keep the selection for this page.
            }
        });
    });
})();
