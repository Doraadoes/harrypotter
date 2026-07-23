/* ==========================================================================
   CYRUS HACKATHON - INTERACTIVE EASTER EGGS ENGINE
   ========================================================================== */

class EasterEggController {
  constructor() {
    this.initFlyingOrb();
    this.initHiddenGoldenKey();
    this.initClickableSpellbook();
    this.initSecretSanctumModal();
  }

  // 1. Flying Golden Orb / Snitch Catching Mini-Game
  initFlyingOrb() {
    const orb = document.getElementById('golden-flying-orb');
    if (!orb) return;

    orb.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.arcaneAudio) window.arcaneAudio.playOrbCatchSound();

      // Spawn massive celebratory spark fireworks
      if (window.magicCursor) {
        for (let i = 0; i < 50; i++) {
          window.magicCursor.addSpark(e.clientX, e.clientY, true);
        }
      }

      // Show Achievement Toast
      this.showToast('🏆 Achievement Unlocked: Swift Seeker! You caught the Golden Arcane Orb! (+100 Secret Guild Points)');
      
      // Temporarily hide orb then re-spawn
      orb.style.display = 'none';
      setTimeout(() => {
        orb.style.display = 'flex';
      }, 15000);
    });
  }

  // 2. Hidden Golden Key in Library
  initHiddenGoldenKey() {
    const key = document.getElementById('hidden-golden-key');
    if (!key) return;

    key.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.arcaneAudio) window.arcaneAudio.playSpellCastSound();
      
      this.openSecretSanctum();
    });
  }

  // 3. Clickable Grimoire Codex Spellbook
  initClickableSpellbook() {
    const spellbookBtn = document.getElementById('spellbook-secret-trigger');
    if (!spellbookBtn) return;

    spellbookBtn.addEventListener('click', () => {
      if (window.arcaneAudio) window.arcaneAudio.playSpellCastSound();

      const spells = [
        "✨ Accio Coffee! (Instant Caffeine Boost Infused)",
        "🔮 Incantatem Code: Debugged all null pointer exceptions!",
        "⚡ Lumos Maxima: Dark mode visual contrast illuminated!",
        "🛡️ Protego Ward: Cyber security shield raised over repository!"
      ];
      const randomSpell = spells[Math.floor(Math.random() * spells.length)];

      alert(`📜 ANCIENT GRIMOIRE SPELL CAST:\n\n${randomSpell}\n\n"The ancient creators of CYRUS smile upon your curious mind!"`);
    });
  }

  // 4. Secret Sanctum Modal
  initSecretSanctumModal() {
    const modal = document.getElementById('secret-sanctum-modal');
    const closeBtn = document.getElementById('close-secret-modal');
    if (!modal || !closeBtn) return;

    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });
  }

  openSecretSanctum() {
    const modal = document.getElementById('secret-sanctum-modal');
    if (modal) {
      modal.classList.add('active');
    }
  }

  showToast(message) {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.right = '30px';
    toast.style.zIndex = '10001';
    toast.style.background = 'linear-gradient(135deg, rgba(14, 17, 38, 0.95), rgba(243, 198, 105, 0.95))';
    toast.style.color = '#0e1126';
    toast.style.fontFamily = 'var(--font-heading)';
    toast.style.fontWeight = '700';
    toast.style.padding = '16px 28px';
    toast.style.borderRadius = '30px';
    toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.8), 0 0 20px rgba(255,215,0,0.8)';
    toast.style.border = '2px solid #ffffff';
    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.6s ease';
      setTimeout(() => toast.remove(), 600);
    }, 5000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.easterEggs = new EasterEggController();
});
