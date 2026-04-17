async function loadComponent(targetId, componentPath) {
    const container = document.getElementById(targetId);
    if (!container) return;

    const url = `https://YOUR_USERNAME.github.io/shared-ui/${componentPath}`;

    const html = await fetch(url).then(r => r.text());
    container.innerHTML = html;
}
