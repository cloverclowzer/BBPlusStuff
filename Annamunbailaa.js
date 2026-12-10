
(function () {
    const watermark = document.createElement("div");

    watermark.style.cssText = `
        position: fixed;
        bottom: 10px;
        right: 12px;
        font: 11px Arial, sans-serif;
        color: #999;
        opacity: 0.75;
        z-index: 999999;
        user-select: none;
    `;

    watermark.innerHTML = `
        © Made by the Katzie Development Team ·
        <a href="https://discord.gg/s5SRHuwDBA"
           target="_blank"
           rel="noopener noreferrer"
           style="color: #7289da; text-decoration: none;">
           Discord
        </a>
    `;

    document.body.appendChild(watermark);

    setTimeout(() => {
        watermark.style.transition = "opacity 0.5s";
        watermark.style.opacity = "0";

        setTimeout(() => watermark.remove(), 500);
    }, 5000);
})();
