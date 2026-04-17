(function() {
    const select = document.getElementById("theme-select");
    if (!select) return;

    const saved = localStorage.getItem("theme") || "default";
    document.body.classList.add(`theme-${saved}`);
    select.value = saved;

    select.addEventListener("change", () => {
        document.body.classList.remove(`theme-${saved}`);
        document.body.classList.add(`theme-${select.value}`);
        localStorage.setItem("theme", select.value);
    });
})();
