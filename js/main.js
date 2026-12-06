/**
 * Hyder Shaikh — Video Editor Portfolio
 * Interactive Systems: NLE Timeline Player, Case-Study Motion Preview Modal,
 * CV Modal, Project Filters, Direct WhatsApp/Email Inquiry, Audio FX & Toast.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  initCustomCursor();
  initScrollReveal();
  initNleTimeline();
  initProjectFilters();
  initSoundEffects();
});

/* -------------------------------------------------------------
 * 1. Navbar Scroll Effect
 * ----------------------------------------------------------- */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 28) {
      navbar.classList.add('py-2.5', 'bg-[#08090D]/95', 'shadow-2xl');
      navbar.classList.remove('py-3.5', 'bg-[#08090D]/80');
    } else {
      navbar.classList.add('py-3.5', 'bg-[#08090D]/80');
      navbar.classList.remove('py-2.5', 'bg-[#08090D]/95', 'shadow-2xl');
    }
  });
}

/* -------------------------------------------------------------
 * 2. Mobile Menu Toggle
 * ----------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');

  if (!menuBtn || !mobileMenu || !menuIcon) return;

  menuBtn.addEventListener('click', () => {
    playClickSFX();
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

/* -------------------------------------------------------------
 * 3. Custom Cinema Cursor Follower (Desktop)
 * ----------------------------------------------------------- */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor || window.innerWidth < 768) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function renderCursor() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(renderCursor);
  }
  requestAnimationFrame(renderCursor);

  const interactives = document.querySelectorAll('a, button, input, select, textarea, .project-card, .nle-clip');
  interactives.forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
  });
}

/* -------------------------------------------------------------
 * 4. Scroll Reveal Observer
 * ----------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* -------------------------------------------------------------
 * 5. Interactive NLE Multi-Track Timeline Player
 * ----------------------------------------------------------- */
const timelineStages = {
  v3: {
    badge: 'V3 • MOTION GRAPHICS',
    title: 'Claude Code — Custom Motion & Kinetic Graphics',
    tool: 'Claude Code',
    detail: 'Programmatic lower thirds, kinetic callouts, title animations, and clean motion overlays engineered to match the brand style.'
  },
  v2: {
    badge: 'V2 • AI VIDEO CREATION',
    title: 'Google Flow — AI-Generated Visual Sequences',
    tool: 'Google Flow',
    detail: 'AI-generated scenes and visual hooks created with Google Flow to elevate storytelling for social campaigns and brand reels.'
  },
  v1: {
    badge: 'V1 • PRIMARY EDIT',
    title: 'Adobe Premiere Pro & CapCut — Raw to Final Export',
    tool: 'Premiere Pro & CapCut',
    detail: 'Clean narrative assembly, tight pacing, beat-matched cuts, and format optimization from raw footage to export.'
  },
  a1: {
    badge: 'A1 • CAPTIONS & CONTENT',
    title: 'Scripts, Captions & Multi-Platform Delivery',
    tool: 'Facebook • IG • TikTok • YT • LinkedIn',
    detail: 'Platform-ready aspect ratios, engaging reel captions, and monthly content calendar alignment for consistent reach.'
  }
};

function initNleTimeline() {
  const playBtn = document.getElementById('nle-play-btn');
  const playIcon = document.getElementById('nle-play-icon');
  const playLabel = document.getElementById('nle-play-label');
  const playhead = document.getElementById('nle-playhead');
  const timecodeEl = document.getElementById('nle-timecode');
  const tracksArea = document.getElementById('nle-tracks-area');
  const clips = document.querySelectorAll('.nle-clip');

  const stageBadge = document.getElementById('nle-stage-badge');
  const stageTitle = document.getElementById('nle-stage-title');
  const stageTool = document.getElementById('nle-stage-tool');
  const stageDetail = document.getElementById('nle-stage-detail');

  if (!playhead || !timecodeEl || !tracksArea) return;

  let isPlaying = false;
  let progress = 18; // percent 0..100
  let rafId = null;
  let lastTs = null;

  const formatSmpte = (pct) => {
    const totalSeconds = (pct / 100) * 45; // 45s timeline sequence
    const mins = Math.floor(totalSeconds / 60);
    const secs = Math.floor(totalSeconds % 60);
    const frames = Math.floor((totalSeconds % 1) * 30);
    return `00:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
  };

  const updateInspector = (trackKey) => {
    const data = timelineStages[trackKey];
    if (!data || !stageBadge) return;

    stageBadge.textContent = data.badge;
    stageTitle.textContent = data.title;
    stageTool.textContent = data.tool;
    stageDetail.textContent = data.detail;

    clips.forEach((c) => {
      if (c.getAttribute('data-track') === trackKey) {
        c.classList.add('active-clip');
      } else {
        c.classList.remove('active-clip');
      }
    });
  };

  const renderPlayhead = () => {
    playhead.style.left = `${progress}%`;
    timecodeEl.textContent = formatSmpte(progress);
  };

  const tick = (ts) => {
    if (!isPlaying) return;
    if (lastTs !== null) {
      const dt = (ts - lastTs) / 1000;
      progress += dt * 7.5;
      if (progress >= 100) progress = 0;
      renderPlayhead();
    }
    lastTs = ts;
    rafId = requestAnimationFrame(tick);
  };

  const togglePlay = () => {
    playClickSFX();
    isPlaying = !isPlaying;
    if (isPlaying) {
      lastTs = null;
      playIcon?.classList.replace('ph-play', 'ph-pause');
      if (playLabel) playLabel.textContent = 'Pause Sequence';
      rafId = requestAnimationFrame(tick);
    } else {
      playIcon?.classList.replace('ph-pause', 'ph-play');
      if (playLabel) playLabel.textContent = 'Play Sequence';
      if (rafId) cancelAnimationFrame(rafId);
    }
  };

  playBtn?.addEventListener('click', togglePlay);

  tracksArea.addEventListener('click', (e) => {
    const rect = tracksArea.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    progress = pct;
    renderPlayhead();
  });

  clips.forEach((clip) => {
    clip.addEventListener('click', (e) => {
      e.stopPropagation();
      playClickSFX();
      const trackKey = clip.getAttribute('data-track');
      const jumpPct = parseFloat(clip.getAttribute('data-pos') || '25');
      progress = jumpPct;
      renderPlayhead();
      updateInspector(trackKey);
    });
  });

  renderPlayhead();
  updateInspector('v1');
}

/* -------------------------------------------------------------
 * 6. Project Category Filtering
 * ----------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projects = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playClickSFX();
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.classList.add('text-slate-300', 'border-white/10');
      });
      btn.classList.add('active');
      btn.classList.remove('text-slate-300', 'border-white/10');

      const filterValue = btn.getAttribute('data-filter');

      projects.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* -------------------------------------------------------------
 * 7. Interactive Project Case Study & Motion Preview Modal
 * ----------------------------------------------------------- */
const projectDetailsData = {
  'mr-visuals': {
    client: 'MR Visuals',
    period: 'November 2026 – Present',
    role: 'Video Editor',
    aspect: '16:9 & 9:16 Multi-Format',
    isVertical: false,
    accent: '#FF2E54',
    title: 'Client Video Production, AI Sequences & Coded Motion',
    summary:
      'Editing client videos end-to-end from raw footage to final export in Adobe Premiere Pro and CapCut, combined with AI-generated visuals in Google Flow and custom motion graphics built using Claude Code.',
    tools: ['Adobe Premiere Pro', 'CapCut', 'Google Flow', 'Claude Code'],
    deliverables: [
      'Raw footage assembly to final 1080p/4K export',
      'Google Flow AI-generated B-roll & concept shots',
      'Custom Claude Code motion graphics & title packs',
      'Brand-aligned revisions with team & clients'
    ],
    videoUrl: ''
  },
  saadgiwear: {
    client: 'Saadgiwear (E-Commerce Brand)',
    period: 'September 2026 – October 2026',
    role: 'Video Editor via FR Software Solution',
    aspect: '9:16 Vertical Reels & Shorts',
    isVertical: true,
    accent: '#F59E0B',
    title: 'E-Commerce Product Reels, AI Visuals & Content Calendar',
    summary:
      'Produced engaging short-form reels and AI product videos for the e-commerce brand Saadgiwear across Facebook, Instagram, TikTok, and YouTube, supported by caption copywriting and monthly content calendars.',
    tools: ['Adobe Premiere Pro', 'Google Flow', 'CapCut', 'Content Calendar'],
    deliverables: [
      'Short-form e-commerce reels for IG, TikTok & FB',
      'AI-generated brand visuals using Google Flow',
      'Hook-driven captions & monthly content calendar',
      'Cross-platform formatting for YouTube & social feeds'
    ],
    videoUrl: ''
  },
  'fr-software': {
    client: 'FR Software Solution',
    period: 'September 2026 – October 2026',
    role: 'Video Editor',
    aspect: '16:9 & 9:16 Social Suite',
    isVertical: false,
    accent: '#06B6D4',
    title: 'Corporate & Tech Social Media Video Pipeline',
    summary:
      'Edited corporate and product-focused videos in Adobe Premiere Pro for FR Software Solution across LinkedIn, Facebook, Instagram, TikTok, and YouTube, with structured monthly video planning.',
    tools: ['Adobe Premiere Pro', 'Google Flow', 'Short-Form Editing', 'Captions'],
    deliverables: [
      'Premiere Pro edits tailored for LinkedIn & YouTube',
      'Short-form social cuts & AI visual segments',
      'Consistent caption writing & posting schedules',
      'Unified visual pacing aligned with brand identity'
    ],
    videoUrl: ''
  },
  'israin-solutions': {
    client: 'Israin Solutions',
    period: 'July 2026 – August 2026',
    role: 'Video Editing Intern',
    aspect: '9:16 Reels & Social Design',
    isVertical: true,
    accent: '#10B981',
    title: 'Multi-Client Brand Reels, Post Designs & Web Blogs',
    summary:
      'Edited videos and reels for multiple agency clients while strictly following each client’s brand guidelines, alongside social media post designs, reel captions, and website blog writing.',
    tools: ['Adobe Premiere Pro', 'CapCut', 'Post Design', 'Content Writing'],
    deliverables: [
      'Multi-client reels following distinct brand guidelines',
      'Social media post graphics for client pages',
      'Engaging captions for reels and social posts',
      'Client goal discovery & website blog articles'
    ],
    videoUrl: ''
  },
  'google-flow': {
    client: 'AI Video Lab',
    period: 'Production Capability',
    role: 'AI Video Creator',
    aspect: '16:9 & 9:16 AI Generation',
    isVertical: false,
    accent: '#38BDF8',
    title: 'Google Flow — AI-Generated Visual Storytelling',
    summary:
      'Creating custom AI-generated video clips using Google Flow and integrating them seamlessly with live-action footage in Premiere Pro and CapCut to produce scroll-stopping hooks.',
    tools: ['Google Flow', 'Adobe Premiere Pro', 'CapCut'],
    deliverables: [
      'Concept-to-clip AI video generation in Google Flow',
      'Seamless blending with raw live footage',
      'Visual hooks for ads, reels, and brand stories'
    ],
    videoUrl: ''
  },
  'claude-motion': {
    client: 'Motion Graphics System',
    period: 'Production Capability',
    role: 'Motion Graphics Builder',
    aspect: '60FPS Coded Motion',
    isVertical: false,
    accent: '#8B5CF6',
    title: 'Claude Code — Custom Motion Graphics & Kinetic Type',
    summary:
      'Building clean, modern motion graphics, animated titles, callouts, and visual overlays using Claude Code to give client edits a distinct, repeatable visual signature.',
    tools: ['Claude Code', 'Adobe Premiere Pro', 'CapCut'],
    deliverables: [
      'Kinetic title cards & animated lower thirds',
      'Clean UI callouts and visual accents',
      'Brand-matched motion templates for fast delivery'
    ],
    videoUrl: ''
  }
};

let modalAnimId = null;

window.openProjectModal = function (key) {
  playClickSFX();
  const modal = document.getElementById('project-modal');
  const data = projectDetailsData[key] || projectDetailsData['mr-visuals'];
  if (!modal) return;

  document.getElementById('pm-client').textContent = `${data.client} • ${data.period}`;
  document.getElementById('pm-title').textContent = data.title;
  document.getElementById('pm-role').textContent = data.role;
  document.getElementById('pm-aspect').textContent = data.aspect;
  document.getElementById('pm-summary').textContent = data.summary;

  const toolsEl = document.getElementById('pm-tools');
  toolsEl.innerHTML = data.tools
    .map(
      (t) =>
        `<span class="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-slate-200">${t}</span>`
    )
    .join('');

  const delivEl = document.getElementById('pm-deliverables');
  delivEl.innerHTML = data.deliverables
    .map(
      (d) =>
        `<li class="flex items-start gap-2.5 text-sm text-slate-300"><i class="ph-fill ph-check-circle text-rose-500 mt-0.5 shrink-0"></i><span>${d}</span></li>`
    )
    .join('');

  const videoEl = document.getElementById('pm-video');
  const canvasEl = document.getElementById('pm-canvas');

  if (data.videoUrl) {
    videoEl.src = data.videoUrl;
    videoEl.classList.remove('hidden');
    canvasEl.classList.add('hidden');
    videoEl.play().catch(() => {});
  } else {
    videoEl.pause();
    videoEl.classList.add('hidden');
    canvasEl.classList.remove('hidden');
    startMotionPreviewCanvas(canvasEl, data);
  }

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

window.closeProjectModal = function () {
  playClickSFX();
  const modal = document.getElementById('project-modal');
  const videoEl = document.getElementById('pm-video');
  if (videoEl) videoEl.pause();
  if (modalAnimId) {
    cancelAnimationFrame(modalAnimId);
    modalAnimId = null;
  }
  modal?.classList.add('hidden');
  document.body.style.overflow = '';
};

function startMotionPreviewCanvas(canvas, data) {
  if (modalAnimId) cancelAnimationFrame(modalAnimId);
  const ctx = canvas.getContext('2d');
  const w = (canvas.width = 720);
  const h = (canvas.height = 405);
  let t = 0;

  const draw = () => {
    t += 0.025;
    ctx.fillStyle = '#07080C';
    ctx.fillRect(0, 0, w, h);

    // Subtle cinema grid
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Animated kinetic aura
    const grad = ctx.createRadialGradient(
      w * 0.5 + Math.sin(t) * 60,
      h * 0.45 + Math.cos(t * 0.8) * 30,
      20,
      w * 0.5,
      h * 0.5,
      260
    );
    grad.addColorStop(0, `${data.accent}44`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Frame guide box (9:16 vs 16:9)
    const boxW = data.isVertical ? 168 : 480;
    const boxH = data.isVertical ? 298 : 270;
    const bx = (w - boxW) / 2;
    const by = (h - boxH) / 2;

    ctx.strokeStyle = data.accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, boxW, boxH);

    // Safe-zone dashed inner frame
    ctx.save();
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.strokeRect(bx + 14, by + 14, boxW - 28, boxH - 28);
    ctx.restore();

    // Animated audio waveform inside frame
    const bars = 24;
    const barAreaW = boxW - 44;
    const startX = bx + 22;
    const baseY = by + boxH - 42;
    for (let i = 0; i < bars; i++) {
      const amp = 8 + Math.abs(Math.sin(t * 2.4 + i * 0.45)) * 26;
      const bw = barAreaW / bars - 3;
      ctx.fillStyle = i % 3 === 0 ? '#F59E0B' : data.accent;
      ctx.fillRect(startX + i * (bw + 3), baseY - amp, bw, amp);
    }

    // Title inside preview monitor
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '700 18px "Syne", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(data.client.toUpperCase(), w / 2, h / 2 - 14);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 12px "Space Grotesk", monospace';
    ctx.fillText(data.aspect, w / 2, h / 2 + 12);

    // Top-left REC & Timecode
    ctx.textAlign = 'left';
    ctx.fillStyle = Math.sin(t * 4) > 0 ? '#FF2E54' : 'rgba(255,46,84,0.3)';
    ctx.beginPath();
    ctx.arc(28, 28, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 12px "Space Grotesk", monospace';
    const secs = Math.floor((t * 3) % 60);
    const frms = Math.floor(((t * 3) % 1) * 30);
    ctx.fillText(`PREVIEW • 00:00:${String(secs).padStart(2, '0')}:${String(frms).padStart(2, '0')}`, 42, 32);

    modalAnimId = requestAnimationFrame(draw);
  };

  draw();
}

/* -------------------------------------------------------------
 * 8. CV Modal System
 * ----------------------------------------------------------- */
window.openCvModal = function () {
  playClickSFX();
  const modal = document.getElementById('cv-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

window.closeCvModal = function () {
  playClickSFX();
  const modal = document.getElementById('cv-modal');
  modal?.classList.add('hidden');
  document.body.style.overflow = '';
};

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
    closeCvModal();
  }
});

document.getElementById('project-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'project-modal') closeProjectModal();
});

document.getElementById('cv-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'cv-modal') closeCvModal();
});

/* -------------------------------------------------------------
 * 9. Copy Helpers & Toast Notification
 * ----------------------------------------------------------- */
window.copyText = function (text, label) {
  playClickSFX();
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
  }, 3400);
}

/* -------------------------------------------------------------
 * 10. Direct WhatsApp / Email Brief Submission
 * ----------------------------------------------------------- */
window.handleFormSubmit = function (event) {
  event.preventDefault();
  playClickSFX();

  const name = document.getElementById('brief-name')?.value.trim() || 'Client';
  const service = document.getElementById('brief-service')?.value || 'Video Editing';
  const platform = document.getElementById('brief-platform')?.value || 'Reels / TikTok / YouTube';
  const details = document.getElementById('brief-details')?.value.trim() || '';

  const text = `Hi Hyder! My name is ${name}.%0A%0A*Service Needed:* ${encodeURIComponent(service)}%0A*Platform:* ${encodeURIComponent(platform)}%0A*Project Brief:* ${encodeURIComponent(details)}`;

  window.open(`https://wa.me/923266739989?text=${text}`, '_blank', 'noopener,noreferrer');
  showToast('Opening WhatsApp with your project brief...');
  event.target.reset();
};

/* -------------------------------------------------------------
 * 11. Subtle Web Audio API Click SFX
 * ----------------------------------------------------------- */
let audioCtx = null;
let sfxEnabled = true;

function initSoundEffects() {
  const toggleBtn = document.getElementById('sfx-toggle');
  const sfxIcon = document.getElementById('sfx-icon');
  if (!toggleBtn || !sfxIcon) return;

  toggleBtn.addEventListener('click', () => {
    sfxEnabled = !sfxEnabled;
    if (sfxEnabled) {
      sfxIcon.classList.replace('ph-speaker-simple-slash', 'ph-speaker-simple-high');
      toggleBtn.classList.remove('opacity-50');
      playClickSFX();
      showToast('Studio Audio FX Enabled');
    } else {
      sfxIcon.classList.replace('ph-speaker-simple-high', 'ph-speaker-simple-slash');
      toggleBtn.classList.add('opacity-50');
      showToast('Studio Audio FX Muted');
    }
  });
}

function playClickSFX() {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(760, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(240, audioCtx.currentTime + 0.035);

    gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.035);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.035);
  } catch {
    // Graceful no-op
  }
}
