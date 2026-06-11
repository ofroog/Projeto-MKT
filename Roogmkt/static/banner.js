(function () {
    const script = document.currentScript;
    const clientId = script.getAttribute("data-client-id"); // ID do cliente
    const containerId = script.getAttribute("data-container"); // ID do div onde o banner vai aparecer
    if (!clientId || !containerId) return;

    const container = document.getElementById(containerId);
    if (!container) return;
    let banners = [];
    let currentIndex = 0;
    const rotationInterval = 10000; // 10s
    function fetchBanners() {
        fetch(`https://provejorv1.onrender.com/api/public/banners/?client_id=${clientId}`)
            .then(res => res.json())
            .then(data => {
                banners = data.sort((a, b) => a.position - b.position);
                if (banners.length > 0) renderBanner();
            })
            .catch(console.error);

    }
    function renderBanner() {
        if (!container || banners.length === 0) return;
        container.innerHTML = ""; // limpa container
        const banner = banners[currentIndex];

        // Impressão

        fetch(`https://provejorv1.onrender.com/api/public/analytics`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                event_type: "story_view",
                story_id: banner.story_id,
                
            }),

        }).catch(console.error);
        // Link e imagem
        const a = document.createElement("a");
        a.href = banner.link;
        a.target = "_blank";
        a.style.display = "block";
        const img = document.createElement("img");
        img.src = banner.image_url;
        img.style.width = "100%";
        img.style.cursor = "pointer";
        a.appendChild(img);
        container.appendChild(a);
        // Clique
        a.addEventListener("click", () => {
            fetch(`https://provejorv1.onrender.com/api/public/analytics`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    event_type: "cta_click",
                    story_id: banner.story_id,
                    
                }),
            }).catch(console.error);
        });
        currentIndex = (currentIndex + 1) % banners.length;
        setTimeout(renderBanner, rotationInterval);
    }

    document.addEventListener("DOMContentLoaded", fetchBanners);

})();