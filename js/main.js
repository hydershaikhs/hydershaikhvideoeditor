/**
 * Hyder Shaikh — Video Editor Portfolio
 * Scroll-Spy Pill Nav, Scroll Reveal, Reel Video Filtering,
 * Full Case Study Modal (with Video Players), CV Modal & WhatsApp Inquiry.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initScrollReveal();
  initScrollSpyNav();
  initReelFilters();
});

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
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

function initScrollSpyNav() {
  const navLinks = document.querySelectorAll('.pill-nav-link');
  const sectionIds = ['home', 'about', 'experience', 'projects', 'contact'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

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

function initReelFilters() {
  const btns = document.querySelectorAll('.reel-filter-btn');
  const cards = document.querySelectorAll('.reel-video-card');

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      cards.forEach((card) => {
        const group = card.getAttribute('data-group');
        if (filter === 'all' || group === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
          const vid = card.querySelector('video');
          if (vid) vid.pause();
        }
      });
    });
  });
}

/* ============================================================================
   Case Studies (Exact Video Editing & UGC Ads Projects from Reference)
   ============================================================================ */
const caseStudiesData = {
  'ai-videos-ugc-ads': {
    category: 'AI VIDEOS & UGC AD PRODUCTION',
    title: 'AI Videos & UGC Ads — Creative Video Production',
    headline: 'High-Converting UGC Advertising & Generative AI Video Storytelling',
    role: 'AI Video Creator & UGC Ad Video Editor',
    objective: 'Direct-Response Ads & Viral Content',
    period: 'Commercial Video Campaigns',
    scope: 'TikTok, IG Reels & Meta Video Ads',
    stats: [
      { label: 'Formats Produced', value: 'UGC + AI' },
      { label: 'Video Quality', value: '4K 60fps' },
      { label: 'Aspect Ratio', value: '9:16 Vertical' },
      { label: 'Retention Hook', value: 'First 3 Sec' }
    ],
    overview:
      'I produce scroll-stopping User-Generated Content (UGC) direct-response ads and cinematic AI-generated videos. Combining psychological hooks, authentic creator pacing, kinetic captions, and generative AI visual synthesis to drive higher retention, click-through rates (CTR), and conversions for modern brands.',
    challenge:
      'In fast-scrolling social feeds, consumers skip traditional corporate commercials within 2 seconds. Brands struggle to capture authentic trust without relatable UGC content, and lack cinematic visual distinction without cutting-edge AI creative production.',
    solution:
      'Developed a dual-engine video workflow: 1) High-converting UGC ad structures featuring relatable creator hooks, problem-agitation, native TikTok/Reels subtitles, and direct calls-to-action; 2) Cutting-edge AI generative video sequences creating futuristic, surreal brand narratives that grab instant curiosity.',
    deliverables: [
      'Direct-Response UGC Ad Editing',
      'Generative AI Video Creation',
      'Hook Strategy & Retention Pacing',
      'Sound Design & Dynamic Subtitles',
      'Multi-Format (9:16 Vertical & 16:9)'
    ],
    videos: [
      {
        badge: 'UGC AD 01',
        src: 'videos/ugc-ads-video-1.mp4',
        poster: 'videos/posters/ugc-ads-video-1.jpg',
        title: 'Direct-Response UGC Ad 01',
        desc: 'Problem-Agitation & Relatable Hook'
      },
      {
        badge: 'UGC AD 02',
        src: 'videos/ugc-ads-video-2.mp4',
        poster: 'videos/posters/ugc-ads-video-2.jpg',
        title: 'Product Showcase UGC 02',
        desc: 'Benefit-Driven Social Proof'
      },
      {
        badge: 'AI VIDEO 01',
        src: 'videos/ai-video-1.mp4',
        poster: 'videos/posters/ai-video-1.jpg',
        title: 'AI Visual Narrative 01',
        desc: 'Generative AI Video Synthesis'
      },
      {
        badge: 'AI VIDEO 02',
        src: 'videos/ai-video-2.mp4',
        poster: 'videos/posters/ai-video-2.jpg',
        title: 'AI Motion Concept 02',
        desc: 'Cinematic AI Motion & Lighting'
      }
    ]
  },
  'video-editing-production': {
    category: 'VIDEO EDITING & AI CONTENT CREATION',
    title: 'Video Editing & AI Video Production',
    headline: 'Creative Video Editing & AI-Powered Visual Storytelling',
    role: 'Video Editor & AI Content Creator',
    objective: 'Content Creation & Visual Branding',
    period: 'Commercial Projects',
    scope: 'Premiere Pro, CapCut & AI Engines',
    stats: [
      { label: 'Editing Software', value: 'Pr + Cap' },
      { label: 'AI Video Tools', value: '3+' },
      { label: 'Resolution', value: '4K UHD' },
      { label: 'Format', value: '9:16' }
    ],
    overview:
      'I create engaging video content for brands and businesses using professional editing tools and AI-powered video generation. My workflow combines creative storytelling, smooth transitions, sound design, color grading, and AI-generated visuals to produce high-quality content for social media, marketing campaigns, and digital platforms.',
    challenge:
      'Brands need consistent high-retention video content that grabs attention in the first 3 seconds while maintaining high aesthetic production standards across reels, shorts, and marketing campaigns.',
    solution:
      'Engineered an end-to-end video production pipeline blending precision Adobe Premiere Pro editing (sound design, pacing, kinetic typography) with AI-powered video synthesis for cinematic, scroll-stopping visuals.',
    deliverables: [
      'Adobe Premiere Pro Editing & Animations',
      'CapCut Trend Content',
      'AI Video Generation',
      'Sound Design & SFX Layering',
      'Motion Graphics & Real Estate Commercials'
    ],
    videos: [
      {
        badge: 'PREMIERE PRO 01',
        src: 'videos/ve-premiere-1.mp4',
        poster: 'videos/posters/ve-premiere-1.jpg',
        title: 'Premiere Pro Video Edit 01',
        desc: 'Sound Design, Subtitles & Custom Animations'
      },
      {
        badge: 'PREMIERE PRO 02',
        src: 'videos/ve-premiere-2.mp4',
        poster: 'videos/posters/ve-premiere-2.jpg',
        title: 'Premiere Pro Video Edit 02',
        desc: 'Sound FX, Kinetic Typography & Motion Pacing'
      },
      {
        badge: 'REAL ESTATE',
        src: 'videos/real-estate-promo.mp4',
        poster: 'videos/posters/real-estate-promo.jpg',
        title: 'Real Estate Commercial Video',
        desc: 'Architectural Property Showcase, Dynamic Cuts & Sound Design'
      },
      {
        badge: 'MOTION GRAPHICS',
        src: 'videos/claude-motion-graphics.mp4',
        poster: 'videos/posters/claude-motion-graphics.jpg',
        title: 'Motion Graphics & Visual Editing',
        desc: 'Dynamic Motion Graphics, Visual Flow & Creative Editing With Claude'
      }
    ]
  }
};

window.openCaseStudy = function (key) {
  const modal = document.getElementById('case-study-modal');
  const data = caseStudiesData[key];
  if (!modal || !data) return;

  document.getElementById('cs-category').textContent = data.category;
  document.getElementById('cs-title').textContent = data.title;
  document.getElementById('cs-headline').textContent = data.headline;
  document.getElementById('cs-meta').textContent = `${data.role} • ${data.scope}`;
  document.getElementById('cs-overview').textContent = data.overview;
  document.getElementById('cs-challenge').textContent = data.challenge;
  document.getElementById('cs-solution').textContent = data.solution;

  document.getElementById('cs-stats').innerHTML = data.stats
    .map(
      (s) => `
      <div class="p-3.5 rounded-xl bg-[#11071F]/80 border border-purple-400/20 text-center">
        <div class="font-bold text-lg text-purple-300">${s.value}</div>
        <div class="text-[11px] font-mono text-slate-400 mt-0.5">${s.label}</div>
      </div>`
    )
    .join('');

  document.getElementById('cs-deliverables').innerHTML = data.deliverables
    .map(
      (d) =>
        `<span class="px-3 py-1 rounded-full bg-purple-600/20 border border-purple-400/25 text-xs text-purple-200">${d}</span>`
    )
    .join('');

  document.getElementById('cs-videos').innerHTML = data.videos
    .map(
      (v) => `
      <div class="rounded-2xl bg-[#11071F] border border-purple-400/20 overflow-hidden flex flex-col">
        <div class="bg-black aspect-[9/16] max-h-[380px] w-full flex items-center justify-center">
          <video controls preload="metadata" playsinline poster="${v.poster}" class="w-full h-full object-contain">
            <source src="${v.src}" type="video/mp4" />
          </video>
        </div>
        <div class="p-4">
          <span class="inline-block px-2.5 py-0.5 rounded-md bg-purple-600/25 border border-purple-400/30 text-[10px] font-mono text-purple-200 mb-2">${v.badge}</span>
          <h5 class="font-bold text-sm text-white">${v.title}</h5>
          <p class="text-xs text-slate-400 mt-1">${v.desc}</p>
        </div>
      </div>`
    )
    .join('');

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

window.closeCaseStudy = function () {
  const modal = document.getElementById('case-study-modal');
  modal?.querySelectorAll('video').forEach((v) => v.pause());
  modal?.classList.add('hidden');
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
    closeCaseStudy();
    closeCvModal();
  }
});

document.getElementById('case-study-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'case-study-modal') closeCaseStudy();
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
