/**
 * Apollo Medical Billing - Main Interaction Script
 */

// --- Page Navigation Logic ---
function navigateTo(pageId) {
    // Scroll to top instantly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show selected page
    const selectedPage = document.getElementById('page-' + pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Update Nav Links Active State
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });

    // Close mobile menu if it's open
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.remove('active');
}

// --- Sticky Navbar Interaction ---
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// --- Mobile Menu Toggle ---
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

// --- Assistant / Virtual Consultant Logic ---
function toggleAssistant(forceState) {
    const panel = document.getElementById('consultant-panel');
    if (forceState !== undefined) {
        if (forceState) panel.classList.remove('hidden');
        else panel.classList.add('hidden');
    } else {
        panel.classList.toggle('hidden');
    }
}

// --- Contact Form Submission Simulation ---
function handleContact(event) {
    event.preventDefault();
    const form = document.getElementById('contact-form');
    const success = document.getElementById('success-msg');
    
    // Simulate API call
    form.style.opacity = '0.5';
    form.style.pointerEvents = 'none';

    setTimeout(() => {
        form.classList.add('hidden');
        success.classList.remove('hidden');
    }, 1000);
}

// --- Specialties Data & Dynamic Rendering ---
const specialties = [
    { name: "Primary Care", icon: "user" },
    { name: "Cardiology", icon: "heart" },
    { name: "Neurology", icon: "zap" },
    { name: "Ophthalmology", icon: "eye" },
    { name: "Orthopedics", icon: "bone" },
    { name: "Internal Medicine", icon: "clipboard" },
    { name: "Pediatrics", icon: "child" },
    { name: "Psychiatry", icon: "brain" },
    { name: "Dermatology", icon: "sparkles" },
    { name: "Urgent Care", icon: "clock" },
    { name: "Surgery Center", icon: "scissors" },
    { name: "DME Providers", icon: "truck" }
];

function renderSpecialties() {
    const container = document.getElementById('specialty-grid');
    if (!container) return;

    specialties.forEach(spec => {
        const card = document.createElement('div');
        card.className = 'spec-card';
        card.innerHTML = `
            <div class="spec-icon-box">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line>
                </svg>
            </div>
            <h4 class="font-bold text-slate-800 uppercase tracking-wider text-xs">${spec.name}</h4>
        `;
        container.appendChild(card);
    });
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderSpecialties();
    
    // Start on home page
    navigateTo('home');

    // Subtle entrance for floating assistant
    setTimeout(() => {
        const assistant = document.getElementById('floating-consultant');
        assistant.style.transform = 'translateY(0)';
        assistant.style.opacity = '1';
    }, 2000);
});