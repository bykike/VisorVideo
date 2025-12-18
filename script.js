const hero = document.getElementById("hero");
const video = document.getElementById("mainVideo");
const title = document.getElementById("video-title");
const desc = document.getElementById("video-desc");
const playBtn = document.getElementById("playBtn");
const cards = document.querySelectorAll("card");

hero.style.backgroundImage = "url('images/fondovideo1.jpg')";

/* PLAY PRINCIPAL */
playBtn.addEventListener("click", () => {
    video.style.display = "block";
    video.play();
});

/* OCULTAR TEXTO AL REPRODUCIR */
video.addEventListener("play", () => {
    document.querySelector(".hero-content").style.opacity = "0";
});

video.addEventListener("pause", () => {
    document.querySelector(".hero-content").style.opacity = "1";
});

video.addEventListener("ended", () => {
  document.querySelector(".hero-content").style.opacity = "1";
  video.style.display = "none";
});


/* CAMBIO DE VÍDEO DESDE SLIDER */
cards.forEach(card => {
    card.addEventListener("click", () => {
        video.pause();
        video.currentTime = 0;

        video.querySelector("source").src = card.dataset.video;
        video.load();

        title.textContent = card.dataset.title;
        desc.textContent = card.dataset.desc;
        document.title = card.dataset.title + " | MiPlataforma";

        hero.style.backgroundImage = `url('${card.dataset.bg}')`;
        video.style.display = "none";
    });
});
