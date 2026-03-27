/**
 * CELCIOUS PORTFOLIO MAIN SCRIPT
 * Features: JSON Gallery Loader, Reveal on Scroll, Smooth Navigation, 
 * Hero Smooth Text, and Interactive Visual Showcase Background.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. FUNGSI LOAD DESIGN DARI JSON ---
    const loadDesigns = async () => {
        const container = document.getElementById('design-container');
        if (!container) return;

        try {
            const response = await fetch('js/designs.json');
            
            if (!response.ok) {
                throw new Error('Gagal mengambil file JSON');
            }
            
            const data = await response.json();

            // KOSONGKAN CONTAINER (Menghapus skeleton loader)
            container.innerHTML = '';

            // MASUKKAN DATA ASLI KE HTML
            data.forEach((item, index) => {
                const designHTML = `
                    <div class="design-item reveal" style="transition-delay: ${(index % 4) * 0.1}s">
                        <img src="${item.img}" alt="${item.title}" loading="lazy">
                        <div class="design-overlay">
                            <span>${item.category}</span>
                            <h4>${item.title}</h4>
                        </div>
                    </div>
                `;
                container.innerHTML += designHTML;
            });

            // Jalankan fungsi reveal setelah elemen ditambahkan ke DOM
            setTimeout(reveal, 150);

        } catch (error) {
            container.innerHTML = `
                <p style="color:var(--accent); text-align:center; grid-column: 1/-1; padding: 40px;">
                    Gagal memuat galeri desain. <br>
                    <small style="color:var(--text-dim)">Pastikan file js/designs.json sudah ada dan formatnya benar.</small>
                </p>
            `;
            console.error("Error loading designs:", error);
        }
    };

    // --- 2. LOGIKA REVEAL ON SCROLL ---
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };

    // --- 3. NAVBAR SCROLL EFFECT ---
    const handleNavbar = () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(10, 10, 12, 0.95)';
            nav.style.borderBottom = '1px solid var(--accent)';
            nav.style.height = '70px';
        } else {
            nav.style.background = 'rgba(10, 10, 12, 0.85)';
            nav.style.borderBottom = '1px solid var(--border)';
            nav.style.height = '80px';
        }
    };

    // --- 4. SMOOTH SCROLL NAVIGASI ---
    const setupSmoothScroll = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };

    // --- 5. ANIMASI HERO TEXT (AUTO START) ---
    const initHeroAnimation = () => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            setTimeout(() => {
                heroContent.classList.add('active');
            }, 300);
        }
    };

    // --- 6. INTERACTIVE AMBIENT GLOW (VISUAL SHOWCASE) ---
    const initVisualAmbient = () => {
        const designSection = document.getElementById('design');
        if (!designSection) return;

        window.addEventListener('mousemove', (e) => {
            // Logika Parallax halus untuk background showcase
            const moveX = (e.clientX / window.innerWidth) * 15;
            const moveY = (e.clientY / window.innerHeight) * 15;
            
            // Menggerakkan background position sedikit untuk efek kedalaman
            designSection.style.backgroundPosition = `${moveX}px ${moveY}px`;
        });
    };

    // --- EXECUTION ---
    
    loadDesigns();
    setupSmoothScroll();
    initHeroAnimation();
    initVisualAmbient();

    window.addEventListener('scroll', () => {
        reveal();
        handleNavbar();
    });
    
    reveal();
    handleNavbar();

    console.log("Celcious Portfolio: System Online 🚀");
});