/**
 * Hyder Shaikh — Video Editor Portfolio
 * Minimal, clean interactions: Navigation, Scroll Reveal,
 * Experience Detail Modal, CV Modal, Copy Toast & WhatsApp Brief.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initScrollReveal();
  initScrollSpyNav();
});

function initScrollSpyNav() {
  const navLinks = document.querySelectorAll('.pill-nav-link');
  const sectionIds = ['home', 'about', 'experience', 'projects', 'contact'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!navLinks.length || !sections.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', target === id);
    });
  };

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.getAttribute('href')?.replace('#', '');
      if (target) setActive(target);
    });
  });

  const onScroll = () => {
    const scrollPos = window.scrollY + 180;
    let current = sectionIds[0];

    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) {
        current = sec.id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      current = 'contact';
    }

    setActive(current);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');

  if (!menuBtn || !mobileMenu || !menuIcon) return;

  menuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
      mobileMenu.classList.remove('hidden');
      menuIcon.classList.replace('ph-list', 'ph-x');
    } else {
      mobileMenu.classList.add('hidden');
      menuIcon.classList.replace('ph-x', 'ph-list');
    }
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuIcon.classList.replace('ph-x', 'ph-list');
    });
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-on-scroll');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

const experienceDetails = {
  'mr-visuals': {
    org: 'MR Visuals',
    role: 'Video Editor',
    period: 'November 2026 – Present',
    summary:
      'Editing client videos end-to-end from raw footage to final export while producing AI video sequences and custom motion graphics.',
    tools: ['Adobe Premiere Pro', 'CapCut', 'Google Flow', 'Claude Code'],
    points: [
      'Edit videos in Adobe Premiere Pro and CapCut, from raw footage to final export.',
      'Create AI-generated videos using Google Flow.',
      'Build motion graphics using Claude Code.',
      'Work with clients and team members to deliver videos that match the brief and brand style.'
    ]
  },
  'fr-software': {
    org: 'FR Software Solution',
    role: 'Video Editor',
    period: 'September 2026 – October 2026',
    summary:
      'Produced brand videos, AI visuals, and short-form social content for FR Software Solution and its e-commerce brand Saadgiwear.',
    tools: ['Adobe Premiere Pro', 'Google Flow', 'Reels & Shorts', 'Content Calendar'],
    points: [
      'Edited videos in Adobe Premiere Pro for FR Software Solution and its e-commerce brand Saadgiwear.',
      'Created AI videos using Google Flow and edited short-form content for social media.',
      'Produced reels and videos for Facebook, Instagram, LinkedIn, TikTok and YouTube.',
      'Wrote captions and built monthly content calendars to plan video content for both brands.'
    ]
  },
  saadgiwear: {
    org: 'Saadgiwear (E-Commerce Brand)',
    role: 'Video Editor — Short-Form & AI Content',
    period: 'September 2026 – October 2026',
    summary:
      'Edited short-form social reels and AI-generated brand videos designed for multi-platform e-commerce engagement.',
    tools: ['Adobe Premiere Pro', 'Google Flow', 'Instagram Reels', 'TikTok'],
    points: [
      'Edited promotional and product videos in Adobe Premiere Pro.',
      'Created AI videos with Google Flow tailored for social media feeds.',
      'Delivered reels across Facebook, Instagram, TikTok, and YouTube.',
      'Planned monthly video content calendars and wrote engaging captions.'
    ]
  },
  'israin-solutions': {
    org: 'Israin Solutions',
    role: 'Video Editing Intern',
    period: 'July 2026 – August 2026',
    summary:
      'Edited videos and reels for multiple agency clients alongside social media post design and content writing.',
    tools: ['Adobe Premiere Pro', 'CapCut', 'Post Design', 'Copywriting'],
    points: [
      'Edited videos and reels for multiple clients, following each client’s brand guidelines.',
      'Created social media post designs for client pages.',
      'Wrote captions for reels and social media posts, and blogs for client websites.',
      'Collaborated with clients to understand their goals and delivered content to match.'
    ]
  }
};

window.openExpModal = function (key) {
  const modal = document.getElementById('exp-modal');
  const data = experienceDetails[key];
  if (!modal || !data) return;

  document.getElementById('em-period').textContent = data.period;
  document.getElementById('em-title').textContent = `${data.role} — ${data.org}`;
  document.getElementById('em-summary').textContent = data.summary;

  document.getElementById('em-tools').innerHTML = data.tools
    .map(
      (t) =>
        `<span class="px-3 py-1 rounded-full bg-[#251C31] border border-purple-400/25 text-xs font-mono text-purple-200">${t}</span>`
    )
    .join('');

  document.getElementById('em-points').innerHTML = data.points
    .map(
      (p) =>
        `<li class="flex items-start gap-2.5 text-sm text-slate-300"><i class="ph-fill ph-check-circle text-purple-400 mt-0.5 shrink-0"></i><span>${p}</span></li>`
    )
    .join('');

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

window.closeExpModal = function () {
  document.getElementById('exp-modal')?.classList.add('hidden');
  document.body.style.overflow = '';
};

window.openCvModal = function () {
  const modal = document.getElementById('cv-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

window.closeCvModal = function () {
  document.getElementById('cv-modal')?.classList.add('hidden');
  document.body.style.overflow = '';
};

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeExpModal();
    closeCvModal();
  }
});

document.getElementById('exp-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'exp-modal') closeExpModal();
});

document.getElementById('cv-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'cv-modal') closeCvModal();
});

window.copyText = function (text, label) {
  if (navigator.clipboard) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(`${label} copied: ${text}`))
      .catch(() => showToast(`${label}: ${text}`));
  } else {
    showToast(`${label}: ${text}`);
  }
};

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.remove('translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 3200);
}

window.handleFormSubmit = function (event) {
  event.preventDefault();
  const name = document.getElementById('brief-name')?.value.trim() || 'Client';
  const service = document.getElementById('brief-service')?.value || 'Video Editing';
  const details = document.getElementById('brief-details')?.value.trim() || '';

  const text = `Hi Hyder! My name is ${name}.%0A%0A*Project:* ${encodeURIComponent(service)}%0A*Details:* ${encodeURIComponent(details)}`;
  window.open(`https://wa.me/923266739989?text=${text}`, '_blank', 'noopener,noreferrer');
  showToast('Opening WhatsApp...');
  event.target.reset();
};
