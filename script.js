/**
 * ==========================================================================
 * LEGACY ARCHITECTURE CONTROLLER MODULE
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigationEngine();
    initFilterEngine();
    initMemoryInjectionEngine();
    initScrollspyEngine();
});

/**
 * 1. RESPONSIVE NAVIGATION MATRIX
 * Controls both mobile alignment toggles and responsive display listeners.
 */
function initNavigationEngine() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');

    if (!menuToggle || !navLinks) return;

    // Toggle functional display on custom click events
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close window safely when standard paths are triggered
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Safe defensive fallback reset if scaling parameters jump boundaries
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

/**
 * 2. STRUCTURAL EXHIBIT FILTER CORE
 * Isolates and changes grid architecture layout without rewriting structural components.
 */
function initFilterEngine() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.pillar-card');
    const gridContainer = document.getElementById('pillarsGrid');

    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Adjust controller layout toggle classes
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const target = btn.getAttribute('data-target');

            // Defensive Grid scaling reconfiguration parameters
            if (target === 'all') {
                if (window.innerWidth >= 992) {
                    gridContainer.style.gridTemplateColumns = '1fr 1fr';
                } else {
                    gridContainer.style.gridTemplateColumns = '1fr';
                }
            } else {
                gridContainer.style.gridTemplateColumns = '1fr';
            }

            // Animate card entries smoothly
            cards.forEach(card => {
                const type = card.getAttribute('data-pillar');
                if (target === 'all' || target === type) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px) scale(0.98)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Re-verify orientation constraints if resizing boundaries shifts actively
    window.addEventListener('resize', () => {
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-target');
        if (activeFilter === 'all' && window.innerWidth >= 992) {
            gridContainer.style.gridTemplateColumns = '1fr 1fr';
        } else {
            gridContainer.style.gridTemplateColumns = '1fr';
        }
    });
}

/**
 * 3. INTERACTIVE DATA INJECTION COMPONENT
 * Handles real-time client validation simulation. Appends form blocks instantly.
 */
function initMemoryInjectionEngine() {
    const form = document.getElementById('memoryForm');
    const feed = document.getElementById('dynamicFeed');

    if (!form || !feed) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Extraction protocols
        const nameInput = document.getElementById('senderName');
        const fatherSelect = document.getElementById('targetFather');
        const msgInput = document.getElementById('messageBody');

        // Validation intercept
        if (!nameInput.value.trim() || !msgInput.value.trim()) return;

        // Clear default fallback placeholder safely if detected
        const fallback = feed.querySelector('.fallback-item');
        if (fallback) fallback.remove();

        // Create new structural item component dynamically
        const newFeedItem = document.createElement('div');
        newFeedItem.className = 'feed-item';
        
        // Setup clean secure text inner configurations
        newFeedItem.innerHTML = `
            <p class="feed-text">"${escapeHtml(msgInput.value.trim())}"</p>
            <span class="feed-meta">By ${escapeHtml(nameInput.value.trim())} • Dedicated to ${fatherSelect.value}</span>
        `;

        // Top-level stack adjustment
        feed.insertBefore(newFeedItem, feed.firstChild.nextSibling);

        // Reset inputs smoothly
        form.reset();
    });
}

/**
 * 4. SYSTEM NAVIGATION HIGHLIGHT ENGINE (SCROLLSPY)
 */
function initScrollspyEngine() {
    const sections = document.querySelectorAll('header, section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120;

        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

/**
 * GLOBAL EXHIBIT MODAL EMULATION CONTROLLERS
 */
function openExhibit(title, text) {
    const modal = document.getElementById('globalModal');
    const mTitle = document.getElementById('modalTitle');
    const mBody = document.getElementById('modalBody');

    if (!modal || !mTitle || !mBody) return;

    mTitle.innerText = title;
    mBody.innerText = text;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Stop secondary window scroll bleed
}

function closeExhibit() {
    const modal = document.getElementById('globalModal');
    if (!modal) return;
    
    modal.classList.remove('open');
    document.body.style.overflow = ''; // Release body lock parameters
}

/**
 * DEFENSIVE SECURITY SANITIZATION UTILITY
 */
function escapeHtml(string) {
    return String(string).replace(/[&<>"']/g, function (s) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[s];
    });
}