function loadComponentLocal(targetId, componentPath) {
    const container = document.getElementById(targetId);
    if (!container) return;

    const xhr = new XMLHttpRequest();
    xhr.open("GET", componentPath, true);

    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4) {
            if (xhr.status === 200 || xhr.status === 0) {
                container.innerHTML = xhr.responseText;
            } else {
                container.innerHTML = "<!-- Failed to load component: " + componentPath + " -->";
            }
        }
    };

    xhr.send(null);
}
