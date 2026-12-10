
(function () {
    "use strict";

    const REDIRECT_URL = "https://youtu.be/eZW57S5Cz8Q";

    function redirect() {
        window.location.replace(REDIRECT_URL);
    }

    document.addEventListener("keydown", function (e) {
        const key = e.key.toLowerCase();

        const blocked =
            key === "f12" ||
            (e.ctrlKey && e.shiftKey &&
                ["i", "j", "c", "k", "m"].includes(key)) ||
            (e.ctrlKey && ["u", "s"].includes(key)) ||
            (e.metaKey && e.altKey &&
                ["i", "j", "c"].includes(key)) ||
            (e.metaKey && e.shiftKey &&
                ["i", "j", "c"].includes(key));

        if (blocked) {
            e.preventDefault();
            e.stopImmediatePropagation();
            redirect();
        }
    }, true);

    document.addEventListener("contextmenu", function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
    }, true);
})();
