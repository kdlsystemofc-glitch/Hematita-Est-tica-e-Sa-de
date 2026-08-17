/**
 * HEMATITA ESTÉTICA E SAÚDE — MOTION & RESPONSIVE ENGINE
 * Production Architecture
 * Progressive Enhancement: Default 100% visible, enhanced on scroll
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initHeaderScroll();
    initScrollReveals();
    initHeroParallax();
    initAudioAmbience();
    initScrollTriggers();
  });

  /* ============================================================
     1. PRE-LOADER CHOREOGRAPHY
     ============================================================ */
  function initLoader() {
    const loader = document.getElementById('native-loader');
    if (!loader) return;

    if (prefersReducedMotion) {
      loader.remove();
      return;
    }

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('loaded');
        setTimeout(() => {
          loader.remove();
        }, 600);
      }, 400);
    });

    setTimeout(() => {
      if (loader && !loader.classList.contains('loaded')) {
        loader.classList.add('loaded');
        setTimeout(() => loader.remove(), 600);
      }
    }, 1000);
  }

  /* ============================================================
     2. FIXED HEADER SCROLL TRANSFORMATION
     ============================================================ */
  function initHeaderScroll() {
    const header = document.getElementById('site-header');
    if (!header) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 40) {
            header.classList.add('scrolled');
          } else {
            header.classList.remove('scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ============================================================
     3. PROGRESSIVE SCROLL-DRIVEN INTERSECTION REVEALS
     ============================================================ */
  function initScrollReveals() {
    const revealElements = document.querySelectorAll(
      '.protocol-item, .topographic-canvas-wrap, .capsule-container, .editorial-manifesto-wrap, .team-showcase-card, .social-proof-card, .booking-glass-card, .location-card'
    );

    if (prefersReducedMotion) {
      revealElements.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '120px 0px 60px 0px',
      threshold: 0.01
    });

    revealElements.forEach(el => observer.observe(el));

    // Ensure all elements are marked revealed after load
    setTimeout(() => {
      revealElements.forEach(el => el.classList.add('is-revealed'));
    }, 1200);
  }

  /* ============================================================
     4. HERO PARALLAX (SUBTLE DEPTH ON SCROLL)
     ============================================================ */
  function initHeroParallax() {
    if (prefersReducedMotion || window.innerWidth < 768) return;

    const heroBg = document.querySelector('.hero-bg-photo');
    const heroContent = document.querySelector('.hero-content');
    if (!heroBg || !heroContent) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking && window.scrollY < window.innerHeight) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          heroBg.style.transform = `translate3d(0, ${scrollY * 0.18}px, 0)`;
          heroContent.style.transform = `translate3d(0, ${scrollY * 0.12}px, 0)`;
          heroContent.style.opacity = `${1 - (scrollY / (window.innerHeight * 0.85))}`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ============================================================
     5. SOUND ORB & WEB AUDIO AMBIENT SYNTHESIZER
     ============================================================ */
  function initAudioAmbience() {
    const audioToggle = document.getElementById('audio-toggle');
    if (!audioToggle) return;

    let audioCtx = null;
    let isPlaying = false;
    let masterGain = null;
    let osc1 = null;
    let osc2 = null;
    let filter = null;

    function startSynth() {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        audioCtx = new AudioContext();
      }

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 2.5);

      filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450, audioCtx.currentTime);

      osc1 = audioCtx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(108, audioCtx.currentTime);

      osc2 = audioCtx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(216, audioCtx.currentTime);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(audioCtx.destination);

      osc1.start();
      osc2.start();
      isPlaying = true;
    }

    function stopSynth() {
      if (masterGain && audioCtx) {
        masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.8);
        setTimeout(() => {
          if (osc1) osc1.stop();
          if (osc2) osc2.stop();
          isPlaying = false;
        }, 850);
      }
    }

    audioToggle.addEventListener('click', () => {
      const meterSpans = audioToggle.querySelectorAll('.orb-meter span');
      const statusDot = audioToggle.querySelector('.orb-status-dot');

      if (!isPlaying) {
        startSynth();
        meterSpans.forEach(span => span.style.animationPlayState = 'running');
        if (statusDot) {
          statusDot.style.animationPlayState = 'running';
          statusDot.style.opacity = '1';
        }
        audioToggle.style.opacity = '1';
      } else {
        stopSynth();
        meterSpans.forEach(span => span.style.animationPlayState = 'paused');
        if (statusDot) {
          statusDot.style.animationPlayState = 'paused';
          statusDot.style.opacity = '0.3';
        }
        audioToggle.style.opacity = '0.7';
      }
    });
  }

  /* ============================================================
     6. SMOOTH SCROLL TRIGGERS
     ============================================================ */
  function initScrollTriggers() {
    const scrollIndicator = document.getElementById('hero-scroll-trigger');
    const transitionSection = document.getElementById('transicao-inicio');
    
    scrollIndicator?.addEventListener('click', () => {
      transitionSection?.scrollIntoView({ behavior: 'smooth' });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });
  }

})();
