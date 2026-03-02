document.querySelectorAll("audio").forEach(audio => {

    const section = audio.closest("section");
    const lines = section.querySelectorAll(".line");

    let autoScroll = true;
    let scrollTimeout;

    // Detectar si el usuario hace scroll
    window.addEventListener("scroll", () => {
        autoScroll = false;

        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            autoScroll = true;
        }, 5000); // después de 4 segundos sin tocar, vuelve a activarse
    });

    audio.addEventListener("timeupdate", () => {

        const currentTime = audio.currentTime;

        lines.forEach((line, index) => {
            const start = parseFloat(line.dataset.time);
            const next = lines[index + 1];
            const end = next ? parseFloat(next.dataset.time) : audio.duration;

            if(currentTime >= start && currentTime < end){

                lines.forEach(l => l.classList.remove("active"));
                line.classList.add("active");

                if(autoScroll){
                    line.scrollIntoView({
                        behavior:"smooth",
                        block:"center"
                    });
                }
            }
        });

    });

});






// TRANSICIÓN ENTRE PÁGINAS
document.querySelectorAll("a[href$='.html']").forEach(link => {
    link.addEventListener("click", function(e){
        e.preventDefault();
        document.body.classList.add("fade-out");
        setTimeout(() => {
            window.location = this.href;
        }, 500);
    });
});

 
// MARCAR LINK ACTIVO AUTOMÁTICAMENTE
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if(linkPage === currentPage){
        link.classList.add("active");
    }
});



