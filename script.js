// ===== STICKY HEADER SCROLL STATE =====
const siteHeader = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 16);
}, { passive: true });

// ===== MOBILE MENU DRAWER =====
const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');

if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.classList.remove('is-open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
    };

    menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isOpen));
        mobileDrawer.classList.toggle('is-open', !isOpen);
        mobileDrawer.setAttribute('aria-hidden', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeDrawer);
    });
}

// ===== PROJECT CATEGORY FILTERING =====
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('#projectsGrid .bento-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetFilter = btn.getAttribute('data-filter');

        filterButtons.forEach(item => {
            const active = item === btn;
            item.classList.toggle('is-active', active);
            item.setAttribute('aria-selected', String(active));
        });

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const shouldShow = targetFilter === 'all' || category === targetFilter;
            card.classList.toggle('is-hidden', !shouldShow);
        });
    });
});

// ===== SKILL BAR PROGRESS ON VIEW =====
const skillBars = document.querySelectorAll('.skill-bar-fill');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const width = target.getAttribute('data-width');
            if (width) {
                target.style.width = width;
            }
            skillObserver.unobserve(target);
        }
    });
}, { threshold: 0.2 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ===== PROJECT CASE STUDY LIGHTBOX MODAL =====
const PROJECT_DETAILS = {
    digilab: {
        meta: 'Flagship Studio · Team KITT · 2026',
        title: 'DigiLab by Sriyans',
        desc: 'A browser-native digital logic simulator, Boolean verification workbench, and real-time collaborative circuit studio built by Team KITT (Sriyans Raj and Devashish). Keeps schematic intuition and formal proof synchronized in one workspace.',
        highlights: [
            { label: '4-State Simulation Engine', text: 'Models logic low (0), high (1), high-impedance (Z), and contention (X) across gates, MSIs, flip-flops, and hierarchical custom ICs.' },
            { label: 'Formal Boolean Workbench', text: 'Includes an exhaustive Truth Table generator (SOP/POS), interactive 2-to-4 variable Karnaugh Map solver, and Boolean-to-Circuit synthesizer.' },
            { label: 'Live Oscilloscope & Multiplayer', text: 'Multi-channel digital timing diagram paired with conflict-free Supabase Realtime rooms using Lamport versioning and live cursor presence.' }
        ],
        stack: 'React 19 · TypeScript 5.8 · Vite 6 · Tailwind CSS v4 · Supabase Realtime · Vitest',
        url: 'https://logic-gates-simulator-4jo.pages.dev/'
    },
    kitt: {
        meta: 'Flagship Workstation · Team KITT · 2026',
        title: 'KITT WORKSPACE',
        desc: 'A full-stack electronics engineering and virtual hardware workstation uniting deterministic digital simulation, Modified Nodal Analysis (MNA) analog solving, interactive 3D breadboard prototyping, and embedded C++ development.',
        highlights: [
            { label: 'Dual MNA & Digital Engines', text: 'Solves nonlinear semiconductor junctions, NE555 timers, op-amps (LM358/LM741), and 74HC logic ICs with continuous circuit safety diagnostics.' },
            { label: '3D Virtual Breadboard Lab', text: 'Three.js lab featuring parametric DIP packages, dynamic resistor color bands, flexible Catmull-Rom jumper wires, and real-time LED bloom.' },
            { label: 'Multi-View Hardware Suite', text: 'Switch seamlessly between 2D Schematics, 3D Lab, Dual-Trace Oscilloscope, Logic Analyzer, Virtual MCU C++ IDE, PCB Footprint Viewer, and AI Copilot.' }
        ],
        stack: 'React 19 · TypeScript · Three.js · MNA Analog Solver · Tailwind CSS v4 · Express',
        url: 'https://workspace-dge.pages.dev/'
    },
    jarvis: {
        meta: 'Voice Interface · Web App · 2025',
        title: 'Jarvis — AI Assistant',
        desc: 'An interactive browser-based voice assistant interface inspired by classic HUD telemetry, featuring real-time acoustic animations and responsive command interactions.',
        highlights: [
            { label: 'Voice-First Interaction', text: 'Supports browser speech recognition and spoken responses with clean visual feedback.' },
            { label: 'Responsive Telemetry UI', text: 'Built from scratch with pure HTML5, CSS3 animations, and vanilla JavaScript.' }
        ],
        stack: 'HTML5 · CSS3 · JavaScript',
        url: 'https://sriyansraj.github.io/Jarvis/'
    },
    calm: {
        meta: 'Wellness & Focus · Web App · 2025',
        title: 'Calm and Focus',
        desc: 'A serene, minimalist focus companion created for quiet study sessions, guided breathing intervals, and ambient soundscapes.',
        highlights: [
            { label: 'Guided Breathing Loop', text: 'Smooth visual pacing cue to help reset focus between deep-work study blocks.' },
            { label: 'Ambient Audio Controls', text: 'Layered calming soundscapes designed to eliminate background distractions.' }
        ],
        stack: 'HTML5 · CSS3 · JavaScript',
        url: 'https://sriyansraj.github.io/Calm-and-Focus/'
    },
    clock: {
        meta: 'Timepiece Utility · Web App · 2025',
        title: 'Clock',
        desc: 'A minimalist digital clock focused on legibility, balanced proportions, and smooth real-time updates across desktop and mobile displays.',
        highlights: [
            { label: 'Tabular Typography', text: 'Zero-jitter numeric alignment ensuring steady readability every second.' },
            { label: 'Minimal Surface', text: 'Clean layout designed to sit unobtrusively on a second screen during coding sessions.' }
        ],
        stack: 'HTML5 · CSS3 · JavaScript',
        url: 'https://sriyansraj.github.io/Clock/'
    },
    calc: {
        meta: 'Physics & Math · Utility · 2025',
        title: 'Advanced Scientific Calculator',
        desc: 'An engineering and school-curriculum scientific calculator covering arithmetic, full trigonometry, and formula manipulation for physics and geometry.',
        highlights: [
            { label: 'Geometry & Physics Solvers', text: 'Computes cylinder radius from volume and height and solves force, power, and work relationships.' },
            { label: 'Trigonometric Precision', text: 'Quick access to trigonometric functions and chained expressions in a single interface.' }
        ],
        stack: 'HTML5 · CSS3 · JavaScript',
        url: 'https://sriyansraj.github.io/Calc/'
    }
};

const modal = document.getElementById('projectModal');
const modalMeta = document.getElementById('modalMeta');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalHighlights = document.getElementById('modalHighlights');
const modalStack = document.getElementById('modalStack');
const modalLiveLink = document.getElementById('modalLiveLink');
const modalClose = document.getElementById('modalClose');
const modalCloseSecondary = document.getElementById('modalCloseSecondary');

let lastFocusedTrigger = null;

function openProjectModal(projectKey, triggerEl) {
    const data = PROJECT_DETAILS[projectKey];
    if (!data || !modal) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalStack.textContent = data.stack;
    modalLiveLink.href = data.url;

    modalHighlights.innerHTML = '';
    data.highlights.forEach(item => {
        const row = document.createElement('p');
        row.className = 'modal-highlight-item';
        const strong = document.createElement('strong');
        strong.textContent = `${item.label}: `;
        row.appendChild(strong);
        row.appendChild(document.createTextNode(item.text));
        modalHighlights.appendChild(row);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
}

function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
    }
}

document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-open-modal');
        if (key) openProjectModal(key, btn);
    });
});

modalClose?.addEventListener('click', closeProjectModal);
modalCloseSecondary?.addEventListener('click', closeProjectModal);

modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeProjectModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});

// ===== DISCORD USERNAME COPY =====
const discordCopyBtn = document.getElementById('discordCopyBtn');
const discordHandle = document.getElementById('discordHandle');

if (discordCopyBtn && discordHandle) {
    discordCopyBtn.addEventListener('click', async () => {
        const username = discordCopyBtn.getAttribute('data-discord') || 'cookergnat46828';
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(username);
                discordHandle.textContent = `Copied: ${username}`;
                setTimeout(() => {
                    discordHandle.textContent = username;
                }, 2000);
            }
        } catch {
            discordHandle.textContent = username;
        }
    });
}

// ===== HERO IMAGE SUBTLE POINTER PARALLAX =====
const heroMediaFrame = document.getElementById('heroMediaFrame');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (heroMediaFrame && !prefersReducedMotion) {
    heroMediaFrame.addEventListener('pointermove', (e) => {
        const rect = heroMediaFrame.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroMediaFrame.style.transform = `perspective(900px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg) translate3d(0, -6px, 0)`;
    });

    heroMediaFrame.addEventListener('pointerleave', () => {
        heroMediaFrame.style.transform = '';
    });
}

// ===== GITHUB CONTRIBUTION HEATMAP =====
const GITHUB_USER = "SRIYANSRAJ";
const githubStatsText = document.getElementById("githubStatsText");
const heatmapGrid = document.getElementById("heatmapGrid");
const heatmapError = document.getElementById("heatmapError");
const heatmapReadout = document.getElementById("heatmapReadout");
const heatmapTotalLabel = document.getElementById("heatmapTotalLabel");

// Pre-bundled 370-day contribution history for SRIYANSRAJ (144 contributions in the last year)
// Renders synchronously and immediately with zero latency, zero flicker, and zero network dependency
const BUNDLED_CONTRIBUTIONS = [{"date":"2025-12-07","count":0,"level":0},{"date":"2025-12-08","count":0,"level":0},{"date":"2025-12-09","count":0,"level":0},{"date":"2025-12-10","count":0,"level":0},{"date":"2025-12-11","count":0,"level":0},{"date":"2025-12-12","count":1,"level":1},{"date":"2025-12-13","count":5,"level":3},{"date":"2025-12-14","count":0,"level":0},{"date":"2025-12-15","count":0,"level":0},{"date":"2025-12-16","count":13,"level":4},{"date":"2025-12-17","count":4,"level":2},{"date":"2025-12-18","count":0,"level":0},{"date":"2025-12-19","count":0,"level":0},{"date":"2025-12-20","count":4,"level":2},{"date":"2025-12-21","count":0,"level":0},{"date":"2025-12-22","count":0,"level":0},{"date":"2025-12-23","count":0,"level":0},{"date":"2025-12-24","count":0,"level":0},{"date":"2025-12-25","count":0,"level":0},{"date":"2025-12-26","count":0,"level":0},{"date":"2025-12-27","count":0,"level":0},{"date":"2025-12-28","count":0,"level":0},{"date":"2025-12-29","count":0,"level":0},{"date":"2025-12-30","count":0,"level":0},{"date":"2025-12-31","count":0,"level":0},{"date":"2026-01-01","count":0,"level":0},{"date":"2026-01-02","count":0,"level":0},{"date":"2026-01-03","count":0,"level":0},{"date":"2026-01-04","count":0,"level":0},{"date":"2026-01-05","count":0,"level":0},{"date":"2026-01-06","count":0,"level":0},{"date":"2026-01-07","count":0,"level":0},{"date":"2026-01-08","count":0,"level":0},{"date":"2026-01-09","count":0,"level":0},{"date":"2026-01-10","count":0,"level":0},{"date":"2026-01-11","count":0,"level":0},{"date":"2026-01-12","count":0,"level":0},{"date":"2026-01-13","count":2,"level":1},{"date":"2026-01-14","count":0,"level":0},{"date":"2026-01-15","count":0,"level":0},{"date":"2026-01-16","count":0,"level":0},{"date":"2026-01-17","count":0,"level":0},{"date":"2026-01-18","count":0,"level":0},{"date":"2026-01-19","count":0,"level":0},{"date":"2026-01-20","count":0,"level":0},{"date":"2026-01-21","count":0,"level":0},{"date":"2026-01-22","count":0,"level":0},{"date":"2026-01-23","count":0,"level":0},{"date":"2026-01-24","count":0,"level":0},{"date":"2026-01-25","count":0,"level":0},{"date":"2026-01-26","count":0,"level":0},{"date":"2026-01-27","count":0,"level":0},{"date":"2026-01-28","count":0,"level":0},{"date":"2026-01-29","count":0,"level":0},{"date":"2026-01-30","count":0,"level":0},{"date":"2026-01-31","count":0,"level":0},{"date":"2026-02-01","count":0,"level":0},{"date":"2026-02-02","count":0,"level":0},{"date":"2026-02-03","count":0,"level":0},{"date":"2026-02-04","count":0,"level":0},{"date":"2026-02-05","count":3,"level":2},{"date":"2026-02-06","count":5,"level":3},{"date":"2026-02-07","count":8,"level":4},{"date":"2026-02-08","count":0,"level":0},{"date":"2026-02-09","count":0,"level":0},{"date":"2026-02-10","count":0,"level":0},{"date":"2026-02-11","count":0,"level":0},{"date":"2026-02-12","count":0,"level":0},{"date":"2026-02-13","count":0,"level":0},{"date":"2026-02-14","count":0,"level":0},{"date":"2026-02-15","count":0,"level":0},{"date":"2026-02-16","count":0,"level":0},{"date":"2026-02-17","count":0,"level":0},{"date":"2026-02-18","count":0,"level":0},{"date":"2026-02-19","count":0,"level":0},{"date":"2026-02-20","count":0,"level":0},{"date":"2026-02-21","count":0,"level":0},{"date":"2026-02-22","count":0,"level":0},{"date":"2026-02-23","count":0,"level":0},{"date":"2026-02-24","count":0,"level":0},{"date":"2026-02-25","count":0,"level":0},{"date":"2026-02-26","count":0,"level":0},{"date":"2026-02-27","count":0,"level":0},{"date":"2026-02-28","count":0,"level":0},{"date":"2026-03-01","count":0,"level":0},{"date":"2026-03-02","count":0,"level":0},{"date":"2026-03-03","count":0,"level":0},{"date":"2026-03-04","count":0,"level":0},{"date":"2026-03-05","count":0,"level":0},{"date":"2026-03-06","count":0,"level":0},{"date":"2026-03-07","count":0,"level":0},{"date":"2026-03-08","count":0,"level":0},{"date":"2026-03-09","count":0,"level":0},{"date":"2026-03-10","count":0,"level":0},{"date":"2026-03-11","count":0,"level":0},{"date":"2026-03-12","count":0,"level":0},{"date":"2026-03-13","count":0,"level":0},{"date":"2026-03-14","count":0,"level":0},{"date":"2026-03-15","count":0,"level":0},{"date":"2026-03-16","count":0,"level":0},{"date":"2026-03-17","count":0,"level":0},{"date":"2026-03-18","count":0,"level":0},{"date":"2026-03-19","count":3,"level":2},{"date":"2026-03-20","count":0,"level":0},{"date":"2026-03-21","count":0,"level":0},{"date":"2026-03-22","count":0,"level":0},{"date":"2026-03-23","count":0,"level":0},{"date":"2026-03-24","count":0,"level":0},{"date":"2026-03-25","count":0,"level":0},{"date":"2026-03-26","count":0,"level":0},{"date":"2026-03-27","count":0,"level":0},{"date":"2026-03-28","count":0,"level":0},{"date":"2026-03-29","count":0,"level":0},{"date":"2026-03-30","count":1,"level":1},{"date":"2026-03-31","count":0,"level":0},{"date":"2026-04-01","count":0,"level":0},{"date":"2026-04-02","count":0,"level":0},{"date":"2026-04-03","count":0,"level":0},{"date":"2026-04-04","count":0,"level":0},{"date":"2026-04-05","count":0,"level":0},{"date":"2026-04-06","count":0,"level":0},{"date":"2026-04-07","count":0,"level":0},{"date":"2026-04-08","count":0,"level":0},{"date":"2026-04-09","count":0,"level":0},{"date":"2026-04-10","count":0,"level":0},{"date":"2026-04-11","count":0,"level":0},{"date":"2026-04-12","count":0,"level":0},{"date":"2026-04-13","count":4,"level":2},{"date":"2026-04-14","count":0,"level":0},{"date":"2026-04-15","count":0,"level":0},{"date":"2026-04-16","count":0,"level":0},{"date":"2026-04-17","count":0,"level":0},{"date":"2026-04-18","count":0,"level":0},{"date":"2026-04-19","count":3,"level":2},{"date":"2026-04-20","count":2,"level":1},{"date":"2026-04-21","count":0,"level":0},{"date":"2026-04-22","count":0,"level":0},{"date":"2026-04-23","count":0,"level":0},{"date":"2026-04-24","count":0,"level":0},{"date":"2026-04-25","count":0,"level":0},{"date":"2026-04-26","count":0,"level":0},{"date":"2026-04-27","count":0,"level":0},{"date":"2026-04-28","count":0,"level":0},{"date":"2026-04-29","count":0,"level":0},{"date":"2026-04-30","count":0,"level":0},{"date":"2026-05-01","count":0,"level":0},{"date":"2026-05-02","count":2,"level":1},{"date":"2026-05-03","count":0,"level":0},{"date":"2026-05-04","count":0,"level":0},{"date":"2026-05-05","count":0,"level":0},{"date":"2026-05-06","count":0,"level":0},{"date":"2026-05-07","count":0,"level":0},{"date":"2026-05-08","count":0,"level":0},{"date":"2026-05-09","count":0,"level":0},{"date":"2026-05-10","count":0,"level":0},{"date":"2026-05-11","count":0,"level":0},{"date":"2026-05-12","count":0,"level":0},{"date":"2026-05-13","count":0,"level":0},{"date":"2026-05-14","count":0,"level":0},{"date":"2026-05-15","count":0,"level":0},{"date":"2026-05-16","count":0,"level":0},{"date":"2026-05-17","count":5,"level":3},{"date":"2026-05-18","count":4,"level":2},{"date":"2026-05-19","count":3,"level":2},{"date":"2026-05-20","count":1,"level":1},{"date":"2026-05-21","count":0,"level":0},{"date":"2026-05-22","count":0,"level":0},{"date":"2026-05-23","count":0,"level":0},{"date":"2026-05-24","count":0,"level":0},{"date":"2026-05-25","count":0,"level":0},{"date":"2026-05-26","count":0,"level":0},{"date":"2026-05-27","count":0,"level":0},{"date":"2026-05-28","count":0,"level":0},{"date":"2026-05-29","count":0,"level":0},{"date":"2026-05-30","count":0,"level":0},{"date":"2026-05-31","count":0,"level":0},{"date":"2026-06-01","count":0,"level":0},{"date":"2026-06-02","count":0,"level":0},{"date":"2026-06-03","count":0,"level":0},{"date":"2026-06-04","count":0,"level":0},{"date":"2026-06-05","count":0,"level":0},{"date":"2026-06-06","count":0,"level":0},{"date":"2026-06-07","count":0,"level":0},{"date":"2026-06-08","count":0,"level":0},{"date":"2026-06-09","count":0,"level":0},{"date":"2026-06-10","count":0,"level":0},{"date":"2026-06-11","count":0,"level":0},{"date":"2026-06-12","count":0,"level":0},{"date":"2026-06-13","count":0,"level":0},{"date":"2026-06-14","count":0,"level":0},{"date":"2026-06-15","count":0,"level":0},{"date":"2026-06-16","count":0,"level":0},{"date":"2026-06-17","count":0,"level":0},{"date":"2026-06-18","count":0,"level":0},{"date":"2026-06-19","count":0,"level":0},{"date":"2026-06-20","count":0,"level":0},{"date":"2026-06-21","count":0,"level":0},{"date":"2026-06-22","count":0,"level":0},{"date":"2026-06-23","count":0,"level":0},{"date":"2026-06-24","count":0,"level":0},{"date":"2026-06-25","count":0,"level":0},{"date":"2026-06-26","count":0,"level":0},{"date":"2026-06-27","count":0,"level":0},{"date":"2026-06-28","count":0,"level":0},{"date":"2026-06-29","count":0,"level":0},{"date":"2026-06-30","count":0,"level":0},{"date":"2026-07-01","count":1,"level":1},{"date":"2026-07-02","count":0,"level":0},{"date":"2026-07-03","count":0,"level":0},{"date":"2026-07-04","count":0,"level":0},{"date":"2026-07-05","count":0,"level":0},{"date":"2026-07-06","count":0,"level":0},{"date":"2026-07-07","count":0,"level":0},{"date":"2026-07-08","count":0,"level":0},{"date":"2026-07-09","count":0,"level":0},{"date":"2026-07-10","count":0,"level":0},{"date":"2026-07-11","count":0,"level":0},{"date":"2026-07-12","count":0,"level":0},{"date":"2026-07-13","count":0,"level":0},{"date":"2026-07-14","count":0,"level":0},{"date":"2026-07-15","count":0,"level":0},{"date":"2026-07-16","count":0,"level":0},{"date":"2026-07-17","count":0,"level":0},{"date":"2026-07-18","count":0,"level":0},{"date":"2026-07-19","count":4,"level":2},{"date":"2026-07-20","count":0,"level":0},{"date":"2026-07-21","count":0,"level":0},{"date":"2026-07-22","count":0,"level":0},{"date":"2026-07-23","count":0,"level":0},{"date":"2026-07-24","count":0,"level":0},{"date":"2026-07-25","count":0,"level":0},{"date":"2026-07-26","count":0,"level":0},{"date":"2026-07-27","count":0,"level":0},{"date":"2026-07-28","count":0,"level":0},{"date":"2026-07-29","count":0,"level":0},{"date":"2026-07-30","count":0,"level":0},{"date":"2026-07-31","count":0,"level":0},{"date":"2026-08-01","count":6,"level":3},{"date":"2026-08-02","count":0,"level":0},{"date":"2026-08-03","count":0,"level":0},{"date":"2026-08-04","count":0,"level":0},{"date":"2026-08-05","count":0,"level":0},{"date":"2026-08-06","count":0,"level":0},{"date":"2026-08-07","count":0,"level":0},{"date":"2026-08-08","count":0,"level":0},{"date":"2026-08-09","count":4,"level":2},{"date":"2026-08-10","count":0,"level":0},{"date":"2026-08-11","count":0,"level":0},{"date":"2026-08-12","count":0,"level":0},{"date":"2026-08-13","count":5,"level":3},{"date":"2026-08-14","count":1,"level":1},{"date":"2026-08-15","count":2,"level":1},{"date":"2026-08-16","count":0,"level":0},{"date":"2026-08-17","count":0,"level":0},{"date":"2026-08-18","count":0,"level":0},{"date":"2026-08-19","count":0,"level":0},{"date":"2026-08-20","count":1,"level":1},{"date":"2026-08-21","count":0,"level":0},{"date":"2026-08-22","count":0,"level":0},{"date":"2026-08-23","count":0,"level":0},{"date":"2026-08-24","count":0,"level":0},{"date":"2026-08-25","count":2,"level":1},{"date":"2026-08-26","count":0,"level":0},{"date":"2026-08-27","count":1,"level":1},{"date":"2026-08-28","count":0,"level":0},{"date":"2026-08-29","count":0,"level":0},{"date":"2026-08-30","count":0,"level":0},{"date":"2026-08-31","count":0,"level":0},{"date":"2026-09-01","count":0,"level":0},{"date":"2026-09-02","count":0,"level":0},{"date":"2026-09-03","count":6,"level":3},{"date":"2026-09-04","count":2,"level":1},{"date":"2026-09-05","count":1,"level":1},{"date":"2026-09-06","count":4,"level":2},{"date":"2026-09-07","count":0,"level":0},{"date":"2026-09-08","count":0,"level":0},{"date":"2026-09-09","count":0,"level":0},{"date":"2026-09-10","count":0,"level":0},{"date":"2026-09-11","count":0,"level":0},{"date":"2026-09-12","count":0,"level":0},{"date":"2026-09-13","count":1,"level":1},{"date":"2026-09-14","count":0,"level":0},{"date":"2026-09-15","count":0,"level":0},{"date":"2026-09-16","count":0,"level":0},{"date":"2026-09-17","count":1,"level":1},{"date":"2026-09-18","count":0,"level":0},{"date":"2026-09-19","count":0,"level":0},{"date":"2026-09-20","count":0,"level":0},{"date":"2026-09-21","count":0,"level":0},{"date":"2026-09-22","count":0,"level":0},{"date":"2026-09-23","count":0,"level":0},{"date":"2026-09-24","count":0,"level":0},{"date":"2026-09-25","count":0,"level":0},{"date":"2026-09-26","count":0,"level":0},{"date":"2026-09-27","count":0,"level":0},{"date":"2026-09-28","count":0,"level":0},{"date":"2026-09-29","count":0,"level":0},{"date":"2026-09-30","count":0,"level":0},{"date":"2026-10-01","count":0,"level":0},{"date":"2026-10-02","count":0,"level":0},{"date":"2026-10-03","count":0,"level":0},{"date":"2026-10-04","count":0,"level":0},{"date":"2026-10-05","count":0,"level":0},{"date":"2026-10-06","count":3,"level":2},{"date":"2026-10-07","count":0,"level":0},{"date":"2026-10-08","count":0,"level":0},{"date":"2026-10-09","count":0,"level":0},{"date":"2026-10-10","count":0,"level":0},{"date":"2026-10-11","count":0,"level":0},{"date":"2026-10-12","count":0,"level":0},{"date":"2026-10-13","count":0,"level":0},{"date":"2026-10-14","count":0,"level":0},{"date":"2026-10-15","count":0,"level":0},{"date":"2026-10-16","count":0,"level":0},{"date":"2026-10-17","count":0,"level":0},{"date":"2026-10-18","count":0,"level":0},{"date":"2026-10-19","count":0,"level":0},{"date":"2026-10-20","count":0,"level":0},{"date":"2026-10-21","count":0,"level":0},{"date":"2026-10-22","count":0,"level":0},{"date":"2026-10-23","count":0,"level":0},{"date":"2026-10-24","count":0,"level":0},{"date":"2026-10-25","count":0,"level":0},{"date":"2026-10-26","count":0,"level":0},{"date":"2026-10-27","count":0,"level":0},{"date":"2026-10-28","count":0,"level":0},{"date":"2026-10-29","count":0,"level":0},{"date":"2026-10-30","count":0,"level":0},{"date":"2026-10-31","count":0,"level":0},{"date":"2026-11-01","count":0,"level":0},{"date":"2026-11-02","count":0,"level":0},{"date":"2026-11-03","count":4,"level":2},{"date":"2026-11-04","count":0,"level":0},{"date":"2026-11-05","count":7,"level":4},{"date":"2026-11-06","count":5,"level":3},{"date":"2026-11-07","count":0,"level":0},{"date":"2026-11-08","count":0,"level":0},{"date":"2026-11-09","count":0,"level":0},{"date":"2026-11-10","count":0,"level":0},{"date":"2026-11-11","count":0,"level":0},{"date":"2026-11-12","count":0,"level":0},{"date":"2026-11-13","count":0,"level":0},{"date":"2026-11-14","count":0,"level":0},{"date":"2026-11-15","count":0,"level":0},{"date":"2026-11-16","count":0,"level":0},{"date":"2026-11-17","count":0,"level":0},{"date":"2026-11-18","count":0,"level":0},{"date":"2026-11-19","count":0,"level":0},{"date":"2026-11-20","count":0,"level":0},{"date":"2026-11-21","count":4,"level":2},{"date":"2026-11-22","count":0,"level":0},{"date":"2026-11-23","count":0,"level":0},{"date":"2026-11-24","count":0,"level":0},{"date":"2026-11-25","count":0,"level":0},{"date":"2026-11-26","count":1,"level":1},{"date":"2026-11-27","count":0,"level":0},{"date":"2026-11-28","count":0,"level":0},{"date":"2026-11-29","count":0,"level":0},{"date":"2026-11-30","count":0,"level":0},{"date":"2026-12-01","count":0,"level":0},{"date":"2026-12-02","count":0,"level":0},{"date":"2026-12-03","count":0,"level":0},{"date":"2026-12-04","count":0,"level":0},{"date":"2026-12-05","count":0,"level":0},{"date":"2026-12-06","count":0,"level":0},{"date":"2026-12-07","count":0,"level":0},{"date":"2026-12-08","count":0,"level":0},{"date":"2026-12-09","count":2,"level":1},{"date":"2026-12-10","count":0,"level":0},{"date":"2026-12-11","count":3,"level":2}];

function renderHeatmapGrid(contributions) {
    if (!heatmapGrid || !Array.isArray(contributions) || contributions.length === 0) return;

    const recentDays = contributions.slice(-371);
    const total = recentDays.reduce((sum, d) => sum + (Number(d.count) || 0), 0);
    if (heatmapTotalLabel) {
        heatmapTotalLabel.textContent = total + " contributions in the last year";
    }

    heatmapGrid.innerHTML = "";

    const firstDate = new Date(recentDays[0].date + "T00:00:00Z");
    const leadingPad = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getUTCDay();
    for (let i = 0; i < leadingPad; i++) {
        const pad = document.createElement("span");
        pad.className = "heatmap-day";
        pad.style.visibility = "hidden";
        pad.setAttribute("aria-hidden", "true");
        heatmapGrid.appendChild(pad);
    }

    recentDays.forEach(day => {
        const cell = document.createElement("button");
        cell.type = "button";
        const level = Math.min(4, Math.max(0, Number(day.level) || 0));
        const count = Number(day.count) || 0;
        cell.className = "heatmap-day level-" + level;
        cell.setAttribute("aria-label", count + " contributions on " + day.date);

        const updateReadout = () => {
            if (heatmapReadout) {
                heatmapReadout.textContent = count + " contribution" + (count === 1 ? "" : "s") + " on " + day.date;
            }
        };

        cell.addEventListener("mouseenter", updateReadout);
        cell.addEventListener("focus", updateReadout);
        heatmapGrid.appendChild(cell);
    });

    if (heatmapError) heatmapError.hidden = true;
    heatmapGrid.hidden = false;
}

// Render instantly from bundled data on page load
if (heatmapGrid) {
    renderHeatmapGrid(BUNDLED_CONTRIBUTIONS);
}

// Background non-blocking update
async function refreshGitHubActivityInBackground() {
    try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 2500);
        const profileRes = await fetch("https://api.github.com/users/" + GITHUB_USER, { signal: controller.signal });
        clearTimeout(timer);
        if (profileRes.ok && githubStatsText) {
            const profile = await profileRes.json();
            githubStatsText.textContent = (profile.public_repos ?? 22) + " Public Repositories · " + (profile.followers ?? 0) + " Followers";
        }
    } catch {
        // Initial fallback text is already set
    }

    const apis = [
        "https://github-contributions-api.jogruber.de/v4/" + GITHUB_USER + "?y=last",
        "github-activity.json",
        "/api/github/activity"
    ];

    for (const url of apis) {
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 2000);
            const res = await fetch(url, { signal: controller.signal });
            clearTimeout(timer);
            if (res.ok) {
                const data = await res.json();
                const list = Array.isArray(data.contributions) ? data.contributions : null;
                if (list && list.length > 0) {
                    renderHeatmapGrid(list);
                    break;
                }
            }
        } catch {
            // continue
        }
    }
}

if (typeof requestIdleCallback === "function") {
    requestIdleCallback(() => refreshGitHubActivityInBackground());
} else {
    setTimeout(refreshGitHubActivityInBackground, 800);
}

// ===== HIGH-PERFORMANCE AMBIENT OOZING PARTICLES =====
const oozeCanvas = document.getElementById("oozeParticlesCanvas");

if (oozeCanvas && !prefersReducedMotion) {
    const ctx = oozeCanvas.getContext("2d");
    if (ctx) {
        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 1.25);

        const pointer = { x: -9999, y: -9999, active: false };
        let isScrolling = false;
        let scrollTimer = null;

        // Pause heavy canvas redraws during active user scroll to ensure 60fps/120fps buttery smooth scrolling
        window.addEventListener("scroll", () => {
            isScrolling = true;
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(() => {
                isScrolling = false;
            }, 100);
        }, { passive: true });

        const palette = [
            "rgba(37, 99, 235, 0.12)",
            "rgba(59, 130, 246, 0.10)",
            "rgba(14, 165, 233, 0.08)",
            "rgba(99, 102, 241, 0.08)",
            "rgba(147, 197, 253, 0.09)"
        ];

        const PARTICLE_COUNT = 14;
        const particles = [];

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 1.25);
            oozeCanvas.width = Math.floor(width * dpr);
            oozeCanvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function createParticle(randomY = true) {
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : height + 30,
                baseR: 12 + Math.random() * 26,
                vx: (Math.random() - 0.5) * 0.3,
                vy: -(0.2 + Math.random() * 0.35),
                pulsePhase: Math.random() * Math.PI * 2,
                pulseSpeed: 0.02 + Math.random() * 0.02,
                color: palette[Math.floor(Math.random() * palette.length)]
            };
        }

        resizeCanvas();
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push(createParticle(true));
        }

        window.addEventListener("resize", resizeCanvas, { passive: true });
        window.addEventListener("pointermove", (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.active = true;
        }, { passive: true });
        window.addEventListener("pointerleave", () => {
            pointer.active = false;
        }, { passive: true });

        function tick(now) {
            // Save 100% compositor and GPU bandwidth during user scroll or when tab is hidden
            if (isScrolling || document.hidden) {
                requestAnimationFrame(tick);
                return;
            }

            const t = now * 0.001;
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx + Math.sin(t * 0.8 + p.pulsePhase) * 0.2;
                p.y += p.vy;

                if (pointer.active) {
                    const dx = p.x - pointer.x;
                    const dy = p.y - pointer.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist > 1 && dist < 120) {
                        const push = ((120 - dist) / 120) * 0.8;
                        p.x += (dx / dist) * push;
                        p.y += (dy / dist) * push;
                    }
                }

                if (p.y < -p.baseR * 2) {
                    Object.assign(p, createParticle(false));
                }
                if (p.x < -p.baseR * 2) p.x = width + p.baseR;
                if (p.x > width + p.baseR * 2) p.x = -p.baseR;

                // Ultra-smooth circular orb with breathing radius
                const r = p.baseR * (1 + Math.sin(t * 2 + p.pulsePhase) * 0.12);
                ctx.beginPath();
                ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
            }

            requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
    }
}
