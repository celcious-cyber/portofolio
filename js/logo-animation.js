/**
 * CELCIOUS LOGO ANIMATION MODULE (Anime.js V4)
 */
import { animate, svg, stagger } from 'https://esm.sh/animejs';

export const initLogoAnimation = () => {
    const logoSvg = document.querySelector('.logo-svg .line');
    if (!logoSvg) return;

    animate(svg.createDrawable('.logo-svg .line'), {
        draw: ['0 0', '0 1', '1 1'],
        ease: 'inOutQuad',
        duration: 2500,
        delay: stagger(120),
        loop: true
    });
};

// Jalankan otomatis jika file ini dipanggil
initLogoAnimation();