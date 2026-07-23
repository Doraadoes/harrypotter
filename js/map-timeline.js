/* ==========================================================================
   CYRUS HACKATHON - CHAMBER OF TIME UNFOLDING MARAUDER'S MAP ENGINE
   ========================================================================== */

class TimelineMapEngine {
  constructor() {
    this.section = document.getElementById('chamber-of-time');
    this.mapContainer = document.getElementById('marauders-map');
    this.milestones = document.querySelectorAll('.marauders-vertical-card');
    
    if (!this.section || !this.mapContainer) return;

    this.bindScrollObserver();
  }

  bindScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.unfoldMap();
        }
      });
    }, { threshold: 0.25 });

    observer.observe(this.section);
  }

  unfoldMap() {
    if (this.mapContainer.classList.contains('map-unfolded')) return;

    // 1. Play Parchment Unseal Sound
    if (window.arcaneAudio) {
      window.arcaneAudio.playSealBreakSound();
    }

    // 2. Unfold Map Parchment
    this.mapContainer.classList.add('map-unfolded');

    // 3. Sequential Spark Sparks on Milestone Cards
    if (this.milestones.length) {
      this.milestones.forEach((card, index) => {
        setTimeout(() => {
          if (window.magicCursor) {
            const rect = card.getBoundingClientRect();
            window.magicCursor.addSpark(rect.left + rect.width / 2, rect.top + rect.height / 2, true);
          }
        }, 500 + (index * 300));
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.timelineMap = new TimelineMapEngine();
});
