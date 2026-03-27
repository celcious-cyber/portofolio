/* Konfigurasi partikel yang elegan & minimalis */
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 50, "density": { "enable": true, "value_area": 800 } },
    "color": { "value": "#f0a500" }, // Warna aksen CELCIOUS
    "shape": { "type": "circle" },
    "opacity": { "value": 0.3, "random": true },
    "size": { "value": 3, "random": true },
    "line_linked": { "enable": true, "distance": 150, "color": "#f0a500", "opacity": 0.1, "width": 1 },
    "move": { "enable": true, "speed": 1, "direction": "none", "random": true, "straight": false, "out_mode": "out" }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": false } },
    "modes": { "grab": { "distance": 200, "line_linked": { "opacity": 0.5 } } }
  },
  "retina_detect": true
});