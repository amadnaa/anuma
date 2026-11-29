/*
 * Sujuvalt liikuv pildikarussell (lõputu lint)
 *
 * Allikad:
 * - Tuts+, "How to create infinite text scrolling in HTML, CSS, and JavaScript"
 *   https://code.tutsplus.com/infinite-text-scrolling-in-html-css-and-javascript--cms-109170t
 *   Põhimõte: sisu kopeeritakse JavaScriptiga, et liikumine saaks
 *   katkestuseta otsast peale alata.
 * - CSS Script, "Smooth, Infinite Scrolling Marquees in Vanilla JavaScript – marquee6k"
 *   https://www.cssscript.com/smooth-infinite-scrolling-marquee/
 *   Põhimõte: animatsioon käib requestAnimationFrame'iga, et see oleks sujuv.
 * (vaadatud 28.11.2026)
 *
 * Kood on kirjutatud nende põhimõtete järgi ja kohandatud selle lehe jaoks.
 */

const SPEED = 40; // liikumise kiirus pikslites sekundis (suurem = kiirem)

const carousel = document.querySelector(".carousel");
const track = document.querySelector(".carousel-track");
const originals = Array.from(track.children);

let offset = 0; // kui palju lint on vasakule liikunud
let lastTime = null;
let paused = false;

// Kopeerib kõik pildid lindi lõppu. Koopiad peidetakse ekraanilugejate eest,
// et pilte ei loetaks kaks korda ette.
function addCopy() {
  originals.forEach(function (img) {
    const copy = img.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    copy.alt = "";
    track.appendChild(copy);
  });
}

// Ühe piltide komplekti laius koos vahega
function setWidth() {
  return (
    track.children[originals.length].offsetLeft - track.children[0].offsetLeft
  );
}

// Lisab koopiaid, kuni lint on piisavalt pikk, et ekraani serv ei jääks kunagi tühjaks
addCopy();
let copies = 1;
function fillTrack() {
  while (
    setWidth() > 0 &&
    copies < 20 &&
    setWidth() * (track.children.length / originals.length - 1) <
      carousel.offsetWidth
  ) {
    copies++;
    addCopy();
  }
}
fillTrack();

// Kui akent suurendatakse (nt täisekraan), lisatakse vajadusel koopiaid juurde
window.addEventListener("resize", fillTrack);

function step(time) {
  if (lastTime === null) {
    lastTime = time;
  }
  const seconds = (time - lastTime) / 1000;
  lastTime = time;

  if (!paused) {
    offset += SPEED * seconds;

    // Kui üks komplekt on täielikult mööda liikunud, hüppab tagasi algusesse.
    // Koopia on täpselt samas kohas, seega hüpet pole näha.
    const width = setWidth();
    if (offset >= width) {
      offset -= width;
    }

    track.style.transform = "translateX(" + -offset + "px)";
  }

  requestAnimationFrame(step);
}

// Hiirega pildi kohal peatub lint, et pilti saaks rahulikult vaadata
carousel.addEventListener("mouseenter", function () {
  paused = true;
});
carousel.addEventListener("mouseleave", function () {
  paused = false;
});

// Kui kasutaja on arvutis liikumise vähendamise sisse lülitanud, lint ei liigu
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
if (!reduceMotion) {
  requestAnimationFrame(step);
}
