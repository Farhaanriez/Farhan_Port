const audio = document.getElementById("background-music");
const unmuteBtn = document.getElementById("unmute-btn");

function playAudio() {
  audio.play().catch((e) => {
    console.log("Autoplay diblokir: ", e);
    if (unmuteBtn) unmuteBtn.style.display = "block";
  });
  audio.muted = false;
}

window.addEventListener("load", () => {
  setTimeout(() => {
    if (localStorage.getItem("audioEnabled") === "true") {
      playAudio();
    }
  }, 100);
});

if (unmuteBtn) {
  unmuteBtn.addEventListener("click", () => {
    playAudio();
    localStorage.setItem("audioEnabled", "true"); 
    unmuteBtn.style.display = "none";
  });
}

function enableAudio() {
  playAudio();
  localStorage.setItem("audioEnabled", "true"); 
  document.removeEventListener("click", enableAudio);
  document.removeEventListener("scroll", enableAudio);
}

document.addEventListener("click", enableAudio);
document.addEventListener("scroll", enableAudio);

audio.addEventListener("canplaythrough", () => {
  if (localStorage.getItem("audioEnabled") === "true") {
    playAudio();
  }
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const navbarHeight = document.querySelector("nav").offsetHeight;
      const offsetTop = target.offsetTop - navbarHeight - 50;
      window.scrollTo({
        top: Math.max(offsetTop, 0),
        behavior: "smooth",
      });
    }
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = "0s";
    }
  });
});
document
  .querySelectorAll("section")
  .forEach((section) => observer.observe(section));

document.querySelectorAll('.project-card a').forEach(link => {
    link.addEventListener('click', function() {
        console.log('Membuka project: ' + this.href);
    });
});