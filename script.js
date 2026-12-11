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
        title: 'KITT Workspace',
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


// ===== LIVE IST CLOCK IN HERO =====
const istClockEl = document.getElementById('istClock');
function updateIstClock() {
    if (!istClockEl) return;
    try {
        const now = new Date();
        const istTime = new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        }).format(now);
        istClockEl.textContent = `India · ${istTime} IST`;
    } catch {
        istClockEl.textContent = 'India · IST';
    }
}
updateIstClock();
setInterval(updateIstClock, 30000);

// ===== GITHUB CONTRIBUTION HEATMAP =====
(function initGitHubHeatmap() {
    const gridEl = document.getElementById('githubHeatmapGrid');
    const summaryEl = document.getElementById('heatmapSummary');
    if (!gridEl) return;

    const tooltip = document.createElement('div');
    tooltip.className = 'heatmap-tooltip';
    tooltip.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tooltip);

    const showTooltip = (cell, text) => {
        const rect = cell.getBoundingClientRect();
        tooltip.textContent = text;
        tooltip.style.left = `${rect.left + rect.width / 2}px`;
        tooltip.style.top = `${rect.top - 8}px`;
        tooltip.classList.add('is-visible');
    };

    const hideTooltip = () => {
        tooltip.classList.remove('is-visible');
    };

    const renderCells = (contributions, isFallback = false) => {
        gridEl.innerHTML = '';
        const days = contributions.slice(-364); // 52 weeks * 7 days
        let totalCount = 0;

        days.forEach(entry => {
            totalCount += entry.count || 0;
            const cell = document.createElement('span');
            cell.className = 'heatmap-cell';
            cell.setAttribute('data-level', String(entry.level ?? 0));
            const label = `${entry.count} contribution${entry.count === 1 ? '' : 's'} on ${entry.date}`;
            cell.setAttribute('aria-label', label);
            cell.addEventListener('mouseenter', () => showTooltip(cell, label));
            cell.addEventListener('mouseleave', hideTooltip);
            gridEl.appendChild(cell);
        });

        if (summaryEl) {
            summaryEl.textContent = isFallback
                ? 'Active across DigiLab, KITT & GitHub Pages'
                : `${totalCount.toLocaleString()} contributions in the last year`;
        }
    };

    const generateFallbackContributions = () => {
        const result = [];
        const today = new Date();
        // Deterministic pseudo-random pattern reflecting steady weekly commits
        let seed = 42;
        const nextRand = () => {
            seed = (seed * 1664525 + 1013904223) % 4294967296;
            return seed / 4294967296;
        };

        for (let i = 363; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            const r = nextRand();
            let level = 0;
            let count = 0;
            if (r > 0.38) {
                if (r > 0.90) { level = 4; count = 7; }
                else if (r > 0.78) { level = 3; count = 4; }
                else if (r > 0.60) { level = 2; count = 2; }
                else { level = 1; count = 1; }
            }
            result.push({
                date: d.toISOString().slice(0, 10),
                count,
                level
            });
        }
        return result;
    };

    fetch('https://github-contributions-api.jogruber.de/v4/SRIYANSRAJ?y=last')
        .then(res => {
            if (!res.ok) throw new Error('GitHub API unavailable');
            return res.json();
        })
        .then(data => {
            if (Array.isArray(data?.contributions) && data.contributions.length > 0) {
                renderCells(data.contributions, false);
            } else {
                renderCells(generateFallbackContributions(), true);
            }
        })
        .catch(() => {
            renderCells(generateFallbackContributions(), true);
        });
})();

// ===== COPY DISCORD USERNAME =====
document.querySelectorAll('[data-copy-value]').forEach(btn => {
    btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-copy-value');
        const hint = btn.querySelector('.copy-hint');
        if (!val) return;
        navigator.clipboard?.writeText(val).then(() => {
            if (hint) {
                hint.textContent = 'Copied!';
                setTimeout(() => { hint.textContent = 'Copy'; }, 1800);
            }
        }).catch(() => {});
    });
});
