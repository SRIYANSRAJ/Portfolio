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
const GITHUB_USER = 'SRIYANSRAJ';
const githubStatsText = document.getElementById('githubStatsText');
const heatmapLoading = document.getElementById('heatmapLoading');
const heatmapGrid = document.getElementById('heatmapGrid');
const heatmapError = document.getElementById('heatmapError');
const heatmapReadout = document.getElementById('heatmapReadout');
const heatmapTotalLabel = document.getElementById('heatmapTotalLabel');

async function fetchWithTimeout(url, ms = 3500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    try {
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timer);
        return response;
    } catch (err) {
        clearTimeout(timer);
        throw err;
    }
}

function renderHeatmapGrid(contributions) {
    if (!heatmapGrid || !Array.isArray(contributions) || contributions.length === 0) {
        if (heatmapLoading) heatmapLoading.hidden = true;
        if (heatmapError) heatmapError.hidden = false;
        return;
    }

    const recentDays = contributions.slice(-371);
    const total = recentDays.reduce((sum, d) => sum + (Number(d.count) || 0), 0);
    if (heatmapTotalLabel) {
        heatmapTotalLabel.textContent = `${total} contributions in the last year`;
    }

    heatmapGrid.innerHTML = '';

    const firstDate = new Date(`${recentDays[0].date}T00:00:00Z`);
    const leadingPad = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getUTCDay();
    for (let i = 0; i < leadingPad; i++) {
        const pad = document.createElement('span');
        pad.className = 'heatmap-day';
        pad.style.visibility = 'hidden';
        pad.setAttribute('aria-hidden', 'true');
        heatmapGrid.appendChild(pad);
    }

    recentDays.forEach(day => {
        const cell = document.createElement('button');
        cell.type = 'button';
        const level = Math.min(4, Math.max(0, Number(day.level) || 0));
        const count = Number(day.count) || 0;
        cell.className = `heatmap-day level-${level}`;
        cell.setAttribute('aria-label', `${count} contributions on ${day.date}`);

        const updateReadout = () => {
            if (heatmapReadout) {
                heatmapReadout.textContent = `${count} contribution${count === 1 ? '' : 's'} on ${day.date}`;
            }
        };

        cell.addEventListener('mouseenter', updateReadout);
        cell.addEventListener('focus', updateReadout);
        heatmapGrid.appendChild(cell);
    });

    if (heatmapLoading) heatmapLoading.hidden = true;
    if (heatmapError) heatmapError.hidden = true;
    heatmapGrid.hidden = false;
}

async function loadGitHubActivity() {
    if (!heatmapGrid) return;

    // Asynchronously fetch profile count without blocking the heatmap render
    (async () => {
        try {
            const profileRes = await fetchWithTimeout(`https://api.github.com/users/${GITHUB_USER}`, 3000);
            if (profileRes.ok && githubStatsText) {
                const profile = await profileRes.json();
                githubStatsText.textContent = `${profile.public_repos ?? 22} Public Repositories · ${profile.followers ?? 0} Followers`;
                return;
            }
        } catch {
            // Quietly ignore and let fallback populate
        }
        if (githubStatsText) {
            githubStatsText.textContent = '22 Public Repositories · Active Open Source';
        }
    })();

    let contributions = null;

    // Strategy 1: Direct public contribution API (CORS enabled, works on GitHub Pages & localhost)
    try {
        const liveRes = await fetchWithTimeout(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`, 3500);
        if (liveRes.ok) {
            const liveData = await liveRes.json();
            if (Array.isArray(liveData.contributions) && liveData.contributions.length > 0) {
                contributions = liveData.contributions;
            }
        }
    } catch {
        // Fall through to Strategy 2
    }

    // Strategy 2: Relative static file bundled in the repository (100% reliable on GitHub Pages)
    if (!contributions) {
        try {
            const staticRes = await fetchWithTimeout('github-activity.json', 3000);
            if (staticRes.ok) {
                const staticData = await staticRes.json();
                if (Array.isArray(staticData.contributions) && staticData.contributions.length > 0) {
                    contributions = staticData.contributions;
                }
            }
        } catch {
            // Fall through to Strategy 3
        }
    }

    // Strategy 3: Express backend proxy (when running in AI Studio / Node environment)
    if (!contributions) {
        try {
            const proxyRes = await fetchWithTimeout('/api/github/activity', 3000);
            if (proxyRes.ok) {
                const proxyData = await proxyRes.json();
                if (Array.isArray(proxyData.contributions) && proxyData.contributions.length > 0) {
                    contributions = proxyData.contributions;
                }
            }
        } catch {
            // Fall through
        }
    }

    if (contributions) {
        renderHeatmapGrid(contributions);
    } else {
        if (heatmapLoading) heatmapLoading.hidden = true;
        if (heatmapError) heatmapError.hidden = false;
    }
}

loadGitHubActivity();

// ===== OOZING LIQUID PARTICLE FIELD =====
const oozeCanvas = document.getElementById('oozeParticlesCanvas');

if (oozeCanvas && !prefersReducedMotion) {
    const ctx = oozeCanvas.getContext('2d');
    if (ctx) {
        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        const pointer = { x: -9999, y: -9999, active: false };

        const palette = [
            'rgba(37, 99, 235, 0.14)',
            'rgba(59, 130, 246, 0.11)',
            'rgba(14, 165, 233, 0.10)',
            'rgba(99, 102, 241, 0.09)',
            'rgba(113, 113, 122, 0.08)'
        ];

        const particles = [];
        const PARTICLE_COUNT = 28;

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            oozeCanvas.width = Math.floor(width * dpr);
            oozeCanvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function createOozeParticle(randomY = true) {
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : height + 40,
                baseR: 10 + Math.random() * 24,
                vx: (Math.random() - 0.5) * 0.35,
                vy: -(0.18 + Math.random() * 0.42),
                phase: Math.random() * Math.PI * 2,
                wobbleSpeed: 0.015 + Math.random() * 0.02,
                lobes: 3 + Math.floor(Math.random() * 3),
                color: palette[Math.floor(Math.random() * palette.length)]
            };
        }

        resizeCanvas();
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push(createOozeParticle(true));
        }

        window.addEventListener('resize', resizeCanvas, { passive: true });
        window.addEventListener('pointermove', (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.active = true;
        }, { passive: true });
        window.addEventListener('pointerleave', () => {
            pointer.active = false;
        }, { passive: true });

        function drawOozeBlob(p, t) {
            const points = 24;
            ctx.beginPath();
            for (let i = 0; i <= points; i++) {
                const angle = (i / points) * Math.PI * 2;
                const wobble =
                    Math.sin(angle * p.lobes + t * p.wobbleSpeed * 60 + p.phase) * 0.18 +
                    Math.cos(angle * (p.lobes - 1) - t * p.wobbleSpeed * 42) * 0.12;
                const r = p.baseR * (1 + wobble);
                const px = p.x + Math.cos(angle) * r;
                const py = p.y + Math.sin(angle) * r;
                if (i === 0) {
                    ctx.moveTo(px, py);
                } else {
                    ctx.lineTo(px, py);
                }
            }
            ctx.closePath();
            ctx.fillStyle = p.color;
            ctx.fill();
        }

        function tick(now) {
            const t = now * 0.001;
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx + Math.sin(t * 0.9 + p.phase) * 0.22;
                p.y += p.vy;

                if (pointer.active) {
                    const dx = p.x - pointer.x;
                    const dy = p.y - pointer.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist > 1 && dist < 140) {
                        const push = ((140 - dist) / 140) * 0.9;
                        p.x += (dx / dist) * push;
                        p.y += (dy / dist) * push;
                    }
                }

                if (p.y < -p.baseR * 2) {
                    Object.assign(p, createOozeParticle(false));
                }
                if (p.x < -p.baseR * 2) p.x = width + p.baseR;
                if (p.x > width + p.baseR * 2) p.x = -p.baseR;

                drawOozeBlob(p, t);
            }

            requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
    }
}
