/**
 * Hyder Shaikh — Video Editor Portfolio
 * Scroll-Spy Pill Nav, Staggered Scroll Reveal,
 * Full-Page Case Study View (with 4 Video Players), Resume Modal & WhatsApp Brief.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initScrollReveal();
  initScrollSpyNav();
  handleInitialHash();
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
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('href')?.replace('#', '');
      mobileMenu.classList.add('hidden');
      menuIcon.classList.replace('ph-x', 'ph-list');
      if (target) {
        e.preventDefault();
        navigateToSection(target);
      }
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
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('href')?.replace('#', '');
      if (target) {
        e.preventDefault();
        navigateToSection(target);
        setActive(target);
      }
    });
  });

  const onScroll = () => {
    const csPage = document.getElementById('case-study-page');
    if (csPage && !csPage.classList.contains('hidden')) {
      setActive('projects');
      return;
    }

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

window.navigateToSection = function (sectionId) {
  const csPage = document.getElementById('case-study-page');
  if (csPage && !csPage.classList.contains('hidden')) {
    closeCaseStudy(false);
  }
  if (window.location.hash.startsWith('#/case-study/')) {
    history.replaceState(null, '', `#${sectionId}`);
  }
  setTimeout(() => {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth' });
  }, 30);
};

/* ============================================================================
   Full-Page Case Studies (Exact Video Editing & UGC Ads Projects)
   ============================================================================ */
const caseStudiesData = {
  'video-editing-production': {
    category: 'VIDEO EDITING & AI CONTENT CREATION',
    objectiveTag: 'Content Creation & Visual Branding',
    title: 'Video Editing & AI Video Production',
    headline: 'Creative Video Editing & AI-Powered Visual Storytelling',
    role: 'Commercial Video Editor & AI Creator',
    objective: 'High-Retention Visual Content',
    timeline: 'Commercial Production',
    model: 'Commercial Video Production',
    scope: 'Premiere Pro, CapCut, After Effects & AI',
    tools: ['Adobe Premiere Pro', 'CapCut', 'After Effects (Basic)', 'Google Flow', 'Claude & Claude Code'],
    videoSectionTitle: 'Video Editing & AI Productions',
    videoSectionSubtitle:
      'Explore real video edits and AI visual creations playing with live transitions and audio design.',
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
    interpretation:
      'Videos produced with aggressive 3-second visual hooks, kinetic text overlays, and synced sound effects consistently achieved higher watch-time retention across Instagram Reels, TikTok, and YouTube Shorts compared to standard video edits.',
    deliverables: [
      {
        title: 'Adobe Premiere Pro Editing',
        desc: 'Professional video editing with smooth cuts, cinematic color grading, motion graphics, and audio mixing.'
      },
      {
        title: 'CapCut Trend Content',
        desc: 'Fast-paced, viral short-form video creation tailored specifically for Instagram Reels, TikTok, and YouTube Shorts.'
      },
      {
        title: 'AI Video & Motion Graphics',
        desc: 'Leveraging Google Flow, Claude, Claude Code, and After Effects for AI visual sequences and motion graphics.'
      }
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
  },
  'ai-videos-ugc-ads': {
    category: 'AI VIDEOS & UGC AD PRODUCTION',
    objectiveTag: 'Direct-Response Ads & Viral Content',
    title: 'AI Videos & UGC Ads — Creative Video Production',
    headline: 'High-Converting UGC Advertising & Generative AI Video Storytelling',
    role: 'AI Video Creator & UGC Video Editor',
    objective: 'High-Converting Direct-Response Ads',
    timeline: 'Commercial Campaigns',
    model: 'Direct-Response Production',
    scope: 'TikTok, IG Reels & Meta Video Ads',
    tools: ['AI Video Engines', 'Adobe Premiere Pro', 'CapCut', 'Sound Design', 'Direct-Response Copy'],
    videoSectionTitle: 'AI Videos & UGC Ads Showcase',
    videoSectionSubtitle:
      'Explore real UGC direct-response ads and generative AI video creations playing below.',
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
    interpretation:
      'Combining relatable UGC authenticity with surreal AI visual sequences delivers maximum viewer retention. UGC ads build immediate organic trust and drive clicks, while AI videos stop the scroll with impossible visuals.',
    deliverables: [
      {
        title: 'Direct-Response UGC Ad Editing',
        desc: 'Structured creator footage with fast-paced cuts, sound effects, on-screen callouts, and problem-solution hooks.'
      },
      {
        title: 'Generative AI Video Synthesis',
        desc: 'Engineered cinematic visual concepts using leading AI video engines for transitions and futuristic product narratives.'
      },
      {
        title: 'Retention Hook & Audio Design',
        desc: 'Crafted first-3-second visual and audio hooks with mastering and SFX that maximize average watch time.'
      }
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
  }
};

window.openCaseStudy = function (key, updateHash = true) {
  const mainView = document.getElementById('portfolio-main');
  const csPage = document.getElementById('case-study-page');
  const data = caseStudiesData[key];
  if (!mainView || !csPage || !data) return;

  document.getElementById('cs-category').textContent = data.category;
  document.getElementById('cs-objective-pill').textContent = data.objectiveTag;
  document.getElementById('cs-title').textContent = data.title;
  document.getElementById('cs-headline').textContent = data.headline;

  document.getElementById('cs-role').textContent = data.role;
  document.getElementById('cs-objective').textContent = data.objective;
  document.getElementById('cs-timeline').textContent = data.timeline;
  document.getElementById('cs-model').textContent = data.model;
  document.getElementById('cs-scope').textContent = data.scope;

  document.getElementById('cs-tools').innerHTML = data.tools
    .map(
      (t) =>
        `<span class="px-3 py-1 rounded-full bg-purple-600/20 border border-purple-400/25 text-xs font-mono text-purple-200">${t}</span>`
    )
    .join('');

  document.getElementById('cs-video-title').textContent = data.videoSectionTitle;
  document.getElementById('cs-video-subtitle').textContent = data.videoSectionSubtitle;

  document.getElementById('cs-videos').innerHTML = data.videos
    .map(
      (v) => `
      <div class="violet-card rounded-2xl overflow-hidden flex flex-col">
        <div class="bg-black aspect-[9/16] w-full flex items-center justify-center">
          <video controls preload="metadata" playsinline poster="${v.poster}" class="w-full h-full object-contain">
            <source src="${v.src}" type="video/mp4" />
          </video>
        </div>
        <div class="p-5">
          <span class="inline-block px-2.5 py-0.5 rounded-md bg-purple-600/25 border border-purple-400/30 text-[10px] font-mono text-purple-200 mb-2">${v.badge}</span>
          <h4 class="font-bold text-base text-white">${v.title}</h4>
          <p class="text-xs text-slate-300 mt-1">${v.desc}</p>
        </div>
      </div>`
    )
    .join('');

  document.getElementById('cs-stats').innerHTML = data.stats
    .map(
      (s) => `
      <div class="p-5 rounded-2xl bg-[#11071F]/80 border border-purple-400/20 text-center">
        <div class="font-extrabold text-2xl text-purple-300">${s.value}</div>
        <div class="text-xs font-mono text-slate-400 mt-1">${s.label}</div>
      </div>`
    )
    .join('');

  document.getElementById('cs-overview').textContent = data.overview;
  document.getElementById('cs-challenge').textContent = data.challenge;
  document.getElementById('cs-solution').textContent = data.solution;
  document.getElementById('cs-interpretation').textContent = data.interpretation;

  document.getElementById('cs-deliverables').innerHTML = data.deliverables
    .map(
      (d) => `
      <div class="p-5 rounded-2xl bg-[#11071F]/70 border border-white/10">
        <h5 class="font-bold text-base text-white mb-2">${d.title}</h5>
        <p class="text-sm text-slate-300 leading-relaxed">${d.desc}</p>
      </div>`
    )
    .join('');

  mainView.classList.add('hidden');
  csPage.classList.remove('hidden');
  csPage.classList.remove('page-enter');
  void csPage.offsetWidth;
  csPage.classList.add('page-enter');

  if (updateHash) {
    history.pushState({ caseStudy: key }, '', `#/case-study/${key}`);
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
  document.querySelectorAll('.pill-nav-link').forEach((l) => {
    l.classList.toggle('active', l.getAttribute('href') === '#projects');
  });
};

window.closeCaseStudy = function (scrollToProjects = true) {
  const mainView = document.getElementById('portfolio-main');
  const csPage = document.getElementById('case-study-page');
  if (!mainView || !csPage) return;

  csPage.querySelectorAll('video').forEach((v) => v.pause());
  csPage.classList.add('hidden');
  mainView.classList.remove('hidden');

  if (scrollToProjects) {
    history.pushState(null, '', '#projects');
    setTimeout(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  }
};

function handleInitialHash() {
  const match = window.location.hash.match(/^#\/case-study\/([a-z0-9-]+)$/i);
  if (match && caseStudiesData[match[1]]) {
    openCaseStudy(match[1], false);
  }
}

window.addEventListener('hashchange', () => {
  const match = window.location.hash.match(/^#\/case-study\/([a-z0-9-]+)$/i);
  if (match && caseStudiesData[match[1]]) {
    openCaseStudy(match[1], false);
  } else {
    const csPage = document.getElementById('case-study-page');
    if (csPage && !csPage.classList.contains('hidden')) {
      closeCaseStudy(false);
    }
  }
});

/* ============================================================================
   Resume Modal
   ============================================================================ */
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
    closeCvModal();
  }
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
