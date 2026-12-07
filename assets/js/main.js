// Site navigation: disclosure menus that work with mouse, touch and keyboard.
// data-menu-toggle="dropdown": desktop dropdowns (one open at a time, close on outside click/focus)
// data-menu-toggle="mobile":   the mobile menu panel
// data-menu-toggle="submenu":  mobile accordions (independent, so the list never shifts under a tap)
(function () {
    var toggles = Array.prototype.slice.call(document.querySelectorAll('[data-menu-toggle]'));

    function panel(btn) { return document.getElementById(btn.getAttribute('aria-controls')); }
    function isOpen(btn) { return btn.getAttribute('aria-expanded') === 'true'; }
    function setOpen(btn, open) {
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel(btn).classList.toggle('hidden', !open);
    }
    function openDropdowns() {
        return toggles.filter(function (b) { return b.dataset.menuToggle === 'dropdown' && isOpen(b); });
    }
    function closeAll() {
        toggles.forEach(function (b) { if (isOpen(b)) setOpen(b, false); });
    }

    toggles.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var open = !isOpen(btn);
            if (open && btn.dataset.menuToggle === 'dropdown') {
                // Only one dropdown open at a time
                openDropdowns().forEach(function (b) { setOpen(b, false); });
            }
            setOpen(btn, open);
        });

        if (btn.dataset.menuToggle === 'dropdown') {
            // Close when keyboard focus moves somewhere else
            btn.parentElement.addEventListener('focusout', function (e) {
                if (e.relatedTarget && !btn.parentElement.contains(e.relatedTarget)) setOpen(btn, false);
            });
        }
    });

    // Escape closes the open dropdown (or the mobile menu) and returns focus to its button
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        var open = openDropdowns();
        if (!open.length) {
            open = toggles.filter(function (b) { return b.dataset.menuToggle === 'mobile' && isOpen(b); });
        }
        if (!open.length) return;
        var last = open[open.length - 1];
        open.forEach(function (b) { setOpen(b, false); });
        last.focus();
    });

    // Clicking outside a dropdown closes it
    document.addEventListener('click', function (e) {
        openDropdowns().forEach(function (b) {
            if (!b.parentElement.contains(e.target)) setOpen(b, false);
        });
    });

    var header = document.getElementById('site-header');
    if (header) {
        // Choosing a link closes every menu, so nothing covers the section you land on
        header.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', closeAll);
        });

        // Mark the current page in the menu
        var here = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1') || '/';
        header.querySelectorAll('a[href^="/"]').forEach(function (a) {
            var href = a.getAttribute('href');
            if (href.indexOf('#') === -1 && href === here) a.setAttribute('aria-current', 'page');
        });
    }

    // Footer year
    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });
})();
