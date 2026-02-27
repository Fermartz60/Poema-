// ─────────────────────────────────────────────
//  POEMA — Edita estas líneas con tu contenido
// ─────────────────────────────────────────────
const poemLines = [
    "Nueve años de luz sincera,",
    "de caminar juntos bajo la luna y el sol.",
    "No eres un año más, ni una espera,",
    "eres el jardín que guarda mi calor.",
    "",
    "Andy, tú que habitas el arte de escuchar,",
    "es imposible de tu magia olvidar",
    "que eres la entrega más pura y real",
    "en este mundo de ruido y adversidad.",
    "",
    "Que este atardecer no sea el peso del paso,",
    "sino el refugio cálido donde tu pluma descanse.",
    "Y que el viento, al tus flores acariciar,",
    "mueva la hoja y deje tus versos volar.",
    "",
    "No es el fin, es un lienzo en blanco,",
    "no temas al tiempo ni a la edad,",
    "que cada vuelta al sol es un nuevo rango,",
    "una experiencia que en tu pecho florecerá.",
    "",
    "Gracias por ser la paz que florece",
    "en este mundo que a veces nos cansa,",
    "pues a tu lado el miedo desaparece",
    "y en un refugio eterno te vuelves.",
    "",
    "¡Feliz vida, Andy! 🌸"
];

// ─────────────────────────────────────────────
//  ESTRELLAS
// ─────────────────────────────────────────────
function createStars() {
    const container = document.getElementById('stars');
    for (let i = 0; i < 60; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = 1 + Math.random() * 2;
        star.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            top: ${Math.random() * 40}%;
            left: ${Math.random() * 100}%;
            --dur: ${2 + Math.random() * 4}s;
            animation-delay: ${Math.random() * 5}s;
        `;
        container.appendChild(star);
    }
}

// ─────────────────────────────────────────────
//  LUCIÉRNAGAS
// ─────────────────────────────────────────────
function createFireflies() {
    for (let i = 0; i < 14; i++) {
        const f = document.createElement('div');
        f.className = 'firefly';
        const rnd = n => (Math.random() - 0.5) * n;
        f.style.cssText = `
            top: ${20 + Math.random() * 55}%;
            left: ${Math.random() * 100}%;
            --dur: ${6 + Math.random() * 8}s;
            --fade: ${1.5 + Math.random() * 2}s;
            --dx1: ${rnd(80)}px; --dy1: ${rnd(60)}px;
            --dx2: ${rnd(80)}px; --dy2: ${rnd(60)}px;
            --dx3: ${rnd(80)}px; --dy3: ${rnd(60)}px;
            animation-delay: ${Math.random() * 8}s;
        `;
        document.body.appendChild(f);
    }
}

// ─────────────────────────────────────────────
//  FLORES
// ─────────────────────────────────────────────
function randomStem() {
    const stems = ['#2d5a27', '#1b4d3e', '#3a6b2a', '#2a5020'];
    return stems[Math.floor(Math.random() * stems.length)];
}

function createFlower(type, xPos) {
    const height   = 18 + Math.random() * 28;
    const delay    = Math.random() * 1.5;
    const swayDeg  = (1 + Math.random() * 2).toFixed(1);
    const swayDur  = (3 + Math.random() * 4).toFixed(1);

    let inner = '';

    if (type === 'daisy') {
        inner = `
            <path d="M25,100 Q${22 + Math.random() * 6},60 25,18"
                stroke="${randomStem()}" stroke-width="2" fill="none"/>
            <g transform="translate(25,18)">
                ${Array.from({ length: 10 }, (_, i) => `
                    <ellipse class="daisy-petal" rx="2.8" ry="10" fill="white" opacity="0.95"
                        transform="rotate(${i * 36})" style="transition:fill .4s"/>
                `).join('')}
                <circle r="5" fill="#ffd600"/>
                <circle r="3" fill="#ff8f00" opacity="0.7"/>
            </g>`;
    } else {
        const hue = 250 + Math.random() * 40;
        inner = `
            <path d="M25,100 Q${20 + Math.random() * 10},55 25,8"
                stroke="${randomStem()}" stroke-width="1.5" fill="none"/>
            <g transform="translate(25,8)">
                ${Array.from({ length: 14 }, (_, i) => `
                    <circle class="lavender-dot" r="2.8"
                        fill="hsl(${hue},60%,68%)"
                        cx="${i % 2 === 0 ? -3 : 3}" cy="${i * 3.2}"
                        opacity="0.85" style="transition:fill .4s"/>
                `).join('')}
            </g>`;
    }

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 50 100");
    svg.classList.add("flower-svg");
    svg.style.cssText = `
        left: ${xPos}%;
        height: ${height}vh;
        animation-delay: ${delay}s, 0s;
        animation-duration: 2s, ${swayDur}s;
        --sway-deg: ${swayDeg}deg;
        --sway-dur: ${swayDur}s;
    `;
    svg.innerHTML = inner;

    // Explosión de pétalos al hacer click en la flor
    svg.addEventListener('click', e => {
        for (let p = 0; p < 8; p++) {
            const particle = document.createElement('div');
            particle.className = 'petal-particle';
            const angle = (p / 8) * Math.PI * 2;
            const dist  = 30 + Math.random() * 40;
            particle.style.cssText = `
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                --tx: ${Math.cos(angle) * dist}px;
                --ty: ${Math.sin(angle) * dist}px;
                background: ${type === 'daisy' ? 'white' : '#b39ddb'};
            `;
            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 900);
        }
    });

    document.getElementById('garden').appendChild(svg);
}

function createGarden() {
    for (let i = 0; i < 52; i++) {
        createFlower(Math.random() > 0.5 ? 'daisy' : 'lavender', Math.random() * 108 - 4);
    }
}

// ─────────────────────────────────────────────
//  CARAS DE GATO AL CLICK EN EL FONDO
// ─────────────────────────────────────────────
function setupHeartClicks() {
    const cats = ['🐱', '😺', '😽', '🐾'];
    document.addEventListener('click', e => {
        if (e.target.closest('.flower-svg') || e.target.closest('.card')) return;
        for (let i = 0; i < 3; i++) {
            const h = document.createElement('div');
            h.className = 'heart-burst';
            h.textContent = cats[Math.floor(Math.random() * cats.length)];
            h.style.cssText = `
                left: ${e.clientX + (Math.random() - 0.5) * 40}px;
                top: ${e.clientY}px;
                animation-delay: ${i * 0.1}s;
                font-size: ${1 + Math.random() * 0.8}rem;
            `;
            document.body.appendChild(h);
            setTimeout(() => h.remove(), 1500);
        }
    });
}

// ─────────────────────────────────────────────
//  POEMA — Aparición línea por línea
// ─────────────────────────────────────────────
function buildPoem() {
    const container = document.getElementById('poem-lines');
    const lastIndex = poemLines.length - 1;

    poemLines.forEach((line, i) => {
        const span = document.createElement('span');
        span.className = [
            'poem-line',
            line === '' ? 'empty'  : '',
            i === lastIndex ? 'finale' : '',
        ].join(' ').trim();
        span.textContent = line || ' ';
        container.appendChild(span);
    });

    // Revelar una línea a la vez con delay escalonado
    const lines = container.querySelectorAll('.poem-line');
    lines.forEach((line, i) => {
        setTimeout(() => line.classList.add('visible'), 600 + i * 380);
    });
}

// ─────────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
    createStars();
    createFireflies();
    createGarden();
    setupHeartClicks();
    setTimeout(buildPoem, 800);
});