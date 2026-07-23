/* ==========================================================================
   CYRUS HACKATHON - MAIN APP CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initIntroOverlay();
  initAudioToggle();
  initGrimoireCodex();
  initMentorEyeTracking();
  initWaxSealedLetters();
  initFormSubmissions();
});

/* 1. Intro Overlay Reveal */
function initIntroOverlay() {
  const introOverlay = document.getElementById('intro-overlay');
  const beginBtn = document.getElementById('begin-journey-btn');

  if (beginBtn && introOverlay) {
    beginBtn.addEventListener('click', () => {
      introOverlay.classList.add('hidden');
      if (window.arcaneAudio) {
        window.arcaneAudio.playSpellChime();
      }
    });
  }
}

/* 2. Audio Mute / Unmute Button */
function initAudioToggle() {
  const audioBtn = document.getElementById('audio-toggle-btn');
  if (!audioBtn) return;

  audioBtn.addEventListener('click', () => {
    if (window.arcaneAudio) {
      window.arcaneAudio.toggleAudio();
    }
  });
}

/* 3. 3D Dual-Page Grimoire Codex Controller & Live Search */
function initGrimoireCodex() {
  const chapterItems = document.querySelectorAll('.chapter-nav-item');
  const chapterContents = document.querySelectorAll('.grimoire-chapter-content');
  const searchInput = document.getElementById('grimoire-search-input');

  // Chapter Switching
  chapterItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetChapterId = item.getAttribute('data-chapter');

      chapterItems.forEach(i => i.classList.remove('active'));
      chapterContents.forEach(c => c.classList.remove('active'));

      item.classList.add('active');
      const targetEl = document.getElementById(targetChapterId);
      if (targetEl) {
        targetEl.classList.add('active');
      }

      if (window.arcaneAudio) window.arcaneAudio.playSealBreakSound();
    });
  });

  // Live Archive Search Filter
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();

      chapterItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query) || query === '') {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }
}

/* 4. Mentor Eye Tracking & 3D Frame Tilt */
function initMentorEyeTracking() {
  const mentorCards = document.querySelectorAll('.mentor-portrait-card');

  mentorCards.forEach(card => {
    const frame = card.querySelector('.portrait-frame-wrapper');
    const avatarSvg = card.querySelector('.portrait-avatar-svg');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // 3D Tilt Frame
      const tiltX = (y / rect.height) * 15;
      const tiltY = -(x / rect.width) * 15;

      if (frame) {
        frame.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
      }

      // Parallax Avatar
      if (avatarSvg) {
        avatarSvg.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      if (frame) frame.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
      if (avatarSvg) avatarSvg.style.transform = 'translate(0px, 0px)';
    });
  });
}

/* 5. Owl Post Wax Sealed Letters Accordion */
function initWaxSealedLetters() {
  const letters = document.querySelectorAll('.wax-sealed-letter');

  letters.forEach(letter => {
    letter.addEventListener('click', () => {
      const isOpen = letter.classList.contains('open');

      letters.forEach(l => l.classList.remove('open'));

      if (!isOpen) {
        letter.classList.add('open');
        if (window.arcaneAudio) window.arcaneAudio.playSealBreakSound();
      }
    });
  });
}

/* 6. Form Submissions & Modals */
function initFormSubmissions() {
  // Registration Modal
  const regBtn = document.getElementById('register-scroll-btn');
  const regModal = document.getElementById('register-modal');
  const closeRegBtn = document.getElementById('close-reg-modal');
  const regForm = document.getElementById('register-form');

  if (regBtn && regModal) {
    regBtn.addEventListener('click', (e) => {
      e.preventDefault();
      regModal.classList.add('active');
    });
  }

  if (closeRegBtn && regModal) {
    closeRegBtn.addEventListener('click', () => {
      regModal.classList.remove('active');
    });
  }

  if (regForm) {
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('📜 Your invitation scroll has been sealed and dispatched to the High Council! Welcome to CYRUS 2026.');
      if (regModal) regModal.classList.remove('active');
      if (window.arcaneAudio) window.arcaneAudio.playSpellCastSound();
    });
  }

  // Contact Form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('🦉 Your owl dispatch has taken flight to Codecell VESIT!');
      contactForm.reset();
      if (window.arcaneAudio) window.arcaneAudio.playSpellCastSound();
    });
  }
}
