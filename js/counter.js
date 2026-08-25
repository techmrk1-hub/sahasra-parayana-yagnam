/**
 * counter.js - Interactive Japa & Parayana Chanting Hub
 * Tailored for RR Individual Home Chanting Pledges & Gotra Tracking
 * Vidya Parayana Student App
 */

import { StorageService } from './storage.js';
import { AudioService } from './audio.js';
import { ScriptureService } from './scriptures.js';

export const CounterService = {
  currentSessionCount: 0,
  targetGoal: 108,
  currentVerseIndex: 0,
  autoPaceTimer: null,
  isAutoPacing: false,

  init(onCountUpdated) {
    this.onCountUpdated = onCountUpdated;
    this.loadState();
    this.render108BeadRing();
    this.bindEvents();
    this.updateDisplay();
  },

  loadState() {
    const student = StorageService.getCurrentStudent();
    const activeSecId = StorageService.getActiveScriptureId();
    if (student?.sections?.[activeSecId]?.pledged) {
      this.targetGoal = student.sections[activeSecId].pledged;
    } else {
      const settings = StorageService.getSettings();
      this.targetGoal = settings.dailyTarget || 108;
    }
  },

  render108BeadRing() {
    const beadsGroup = document.getElementById('malaBeadsGroup');
    if (!beadsGroup) return;

    beadsGroup.innerHTML = '';
    const totalBeads = 108;
    const radius = 148;
    const centerX = 170;
    const centerY = 170;

    for (let i = 0; i < totalBeads; i++) {
      const angle = (i / totalBeads) * (2 * Math.PI) - (Math.PI / 2);
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', x);
      circle.setAttribute('cy', y);
      circle.setAttribute('r', i === 0 || i === 107 ? '4' : '2.5');
      circle.setAttribute('class', 'bead-dot');
      circle.setAttribute('id', `bead-${i}`);
      beadsGroup.appendChild(circle);
    }
  },

  bindEvents() {
    // 1. Center Sacred Tap Orb
    const tapOrb = document.getElementById('sacredTapOrb');
    if (tapOrb) {
      tapOrb.addEventListener('click', (e) => {
        e.preventDefault();
        this.addCount(1);
        this.triggerRippleEffect();
      });
    }

    // 2. Keyboard Spacebar shortcut for chanting
    document.addEventListener('keydown', (e) => {
      const counterView = document.getElementById('counterView');
      const isInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      if (counterView && counterView.style.display !== 'none' && !isInput) {
        if (e.code === 'Space') {
          e.preventDefault();
          this.addCount(1);
          this.triggerRippleEffect();
        }
      }
    });

    // 3. Quick Action Buttons
    const btnPlus1 = document.getElementById('countPlus1Btn');
    const btnPlus10 = document.getElementById('countPlus10Btn');
    const btnPlus108 = document.getElementById('countPlus108Btn');
    const btnMinus1 = document.getElementById('countMinusBtn');
    const btnReset = document.getElementById('resetCurrentCountBtn');

    if (btnPlus1) btnPlus1.addEventListener('click', () => this.addCount(1));
    if (btnPlus10) btnPlus10.addEventListener('click', () => this.addCount(10));
    if (btnPlus108) btnPlus108.addEventListener('click', () => this.addCount(108));
    if (btnMinus1) btnMinus1.addEventListener('click', () => this.addCount(-1));
    if (btnReset) btnReset.addEventListener('click', () => this.resetSessionCount());

    // 4. Auto-Pacer Metronome
    const autoPaceToggle = document.getElementById('autoPaceToggle');
    const autoPaceControls = document.getElementById('autoPaceControls');
    const autoPaceBpm = document.getElementById('autoPaceBpm');
    const bpmValue = document.getElementById('bpmValue');

    if (autoPaceToggle) {
      autoPaceToggle.addEventListener('change', (e) => {
        this.isAutoPacing = e.target.checked;
        if (autoPaceControls) {
          autoPaceControls.style.display = this.isAutoPacing ? 'block' : 'none';
        }
        if (this.isAutoPacing) {
          this.startAutoPacer();
        } else {
          this.stopAutoPacer();
        }
      });
    }

    if (autoPaceBpm && bpmValue) {
      autoPaceBpm.addEventListener('input', (e) => {
        bpmValue.textContent = e.target.value;
        if (this.isAutoPacing) {
          this.startAutoPacer();
        }
      });
    }

    // 5. Verse Navigator
    const prevVerseBtn = document.getElementById('prevVerseBtn');
    const nextVerseBtn = document.getElementById('nextVerseBtn');
    if (prevVerseBtn) prevVerseBtn.addEventListener('click', () => this.changeVerse(-1));
    if (nextVerseBtn) nextVerseBtn.addEventListener('click', () => this.changeVerse(1));

    // 6. Sound & Volume Sliders
    const bellSlider = document.getElementById('bellVolumeSlider');
    const tanpuraSlider = document.getElementById('tanpuraVolumeSlider');
    if (bellSlider) {
      bellSlider.addEventListener('input', (e) => AudioService.setBellVolume(e.target.value));
    }
    if (tanpuraSlider) {
      tanpuraSlider.addEventListener('input', (e) => AudioService.setTanpuraVolume(e.target.value));
    }
  },

  addCount(amount) {
    const student = StorageService.getCurrentStudent();
    const activeSecId = StorageService.getActiveScriptureId();

    if (amount < 0 && this.currentSessionCount <= 0 && (!student || !student.sections?.[activeSecId]?.completed)) {
      return;
    }

    this.currentSessionCount = Math.max(0, this.currentSessionCount + amount);
    
    // Save to user storage
    StorageService.updateCurrentStudentProgress(amount, activeSecId);

    const updatedStudent = StorageService.getCurrentStudent();
    const secCompleted = updatedStudent?.sections?.[activeSecId]?.completed || this.currentSessionCount;
    const isMalaComplete = secCompleted > 0 && secCompleted % 108 === 0;

    if (amount > 0) {
      AudioService.playBell(isMalaComplete);
    }

    if (isMalaComplete && amount > 0) {
      window.showToast(`🎉 108 Mala Complete! Completed count: ${secCompleted}`, 'success');
    }

    this.updateDisplay();

    if (this.onCountUpdated) {
      this.onCountUpdated(secCompleted);
    }
  },

  resetSessionCount() {
    if (confirm("Reset current session counter? (Your total saved counts remain secure)")) {
      this.currentSessionCount = 0;
      this.updateDisplay();
      window.showToast("Session count reset to 0", "info");
    }
  },

  startAutoPacer() {
    this.stopAutoPacer();
    const bpmInput = document.getElementById('autoPaceBpm');
    const bpm = bpmInput ? parseInt(bpmInput.value, 10) : 30;
    const intervalMs = (60 / bpm) * 1000;

    this.autoPaceTimer = setInterval(() => {
      this.addCount(1);
      this.triggerRippleEffect();
    }, intervalMs);
  },

  stopAutoPacer() {
    if (this.autoPaceTimer) {
      clearInterval(this.autoPaceTimer);
      this.autoPaceTimer = null;
    }
  },

  triggerRippleEffect() {
    const wave = document.getElementById('orbRippleWave');
    if (wave) {
      wave.classList.remove('animate');
      void wave.offsetWidth;
      wave.classList.add('animate');
    }
  },

  updateDisplay() {
    const student = StorageService.getCurrentStudent();
    const activeScriptureId = StorageService.getActiveScriptureId();
    const scripture = ScriptureService.getScriptureById(activeScriptureId);

    // Section specific numbers
    const secData = student?.sections?.[activeScriptureId] || { pledged: this.targetGoal || 108, completed: this.currentSessionCount, remaining: this.targetGoal };
    const pledgedCount = secData.pledged || 108;
    const completedCount = secData.completed !== undefined ? secData.completed : this.currentSessionCount;
    const remainingCount = Math.max(0, pledgedCount - completedCount);

    const completedMalas = Math.floor(completedCount / 108);
    const beadNumber = completedCount % 108;

    const toDevanagari = (num) => {
      const dMap = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
      return String(num).replace(/\d/g, d => dMap[parseInt(d, 10)]);
    };

    // Update center display with dual Devanagari & Latin counts
    const countDisplay = document.getElementById('currentCountDisplay');
    const targetText = document.getElementById('orbTargetText');
    if (countDisplay) {
      countDisplay.innerHTML = `<span style="font-family: var(--font-hindi); font-size: 2.4rem; color: #FFF2A3; display: block; line-height: 1;">${toDevanagari(completedCount)}</span><span style="font-size: 1.1rem; opacity: 0.85; font-family: var(--font-mono);">${completedCount}</span>`;
    }
    if (targetText) {
      targetText.innerHTML = `॥ संकल्पः ${toDevanagari(pledgedCount)} ॥ शेषम्: ${toDevanagari(remainingCount)}`;
    }

    // Update Mala Stats
    const malasCountElem = document.getElementById('completedMalasCount');
    const beadCountElem = document.getElementById('currentBeadCount');
    const todayElem = document.getElementById('todayTotalCount');
    if (malasCountElem) malasCountElem.innerHTML = `<span style="font-family: var(--font-hindi);">${toDevanagari(completedMalas)}</span> <small>(${completedMalas})</small>`;
    if (beadCountElem) beadCountElem.innerHTML = `<span style="font-family: var(--font-hindi);">${toDevanagari(beadNumber)} / १०८</span> <small>(${beadNumber}/108)</small>`;
    if (todayElem) todayElem.innerHTML = `<span style="font-family: var(--font-hindi);">${toDevanagari(completedCount)}</span> <small>(${completedCount})</small>`;

    // Update Target Progress Fill
    const targetPercent = Math.min(100, Math.round((completedCount / (pledgedCount || 1)) * 100));
    const targetPctElem = document.getElementById('targetPercent');
    const targetFillElem = document.getElementById('targetProgressFill');
    const targetRemElem = document.getElementById('targetRemainingText');
    
    if (targetPctElem) targetPctElem.textContent = `${targetPercent}%`;
    if (targetFillElem) targetFillElem.style.width = `${targetPercent}%`;
    if (targetRemElem) {
      targetRemElem.textContent = remainingCount > 0 ? `${remainingCount} chants remaining to reach pledge (${pledgedCount})` : `🎉 Pledged Goal of ${pledgedCount} Completed!`;
    }

    // Update 108 SVG Bead Ring
    this.updateBeadRingVisuals(beadNumber);

    // Update Scripture & Sankalpa Header details
    const activeTitle = document.getElementById('activeChantTitle');
    const activeDesc = document.getElementById('activeChantDesc');
    if (activeTitle && scripture) activeTitle.textContent = scripture.title;
    if (activeDesc) {
      const gotraText = student?.gotra ? `Gotra: ${student.gotra} (Event Purnahuti Sankalpam)` : 'Event Purnahuti Sankalpam';
      activeDesc.textContent = `${gotraText} | Pledged: ${pledgedCount} • Completed: ${completedCount} • Remaining: ${remainingCount}`;
    }

    // Update Verse details
    this.renderCurrentVerse(scripture);
  },

  updateBeadRingVisuals(currentBead) {
    const totalBeads = 108;
    for (let i = 0; i < totalBeads; i++) {
      const bead = document.getElementById(`bead-${i}`);
      if (bead) {
        if (i < currentBead) {
          bead.classList.add('active');
        } else {
          bead.classList.remove('active');
        }
      }
    }

    const ringCircle = document.getElementById('ringProgressCircle');
    if (ringCircle) {
      const circumference = 2 * Math.PI * 148;
      const offset = circumference - (currentBead / totalBeads) * circumference;
      ringCircle.style.strokeDashoffset = offset;
    }
  },

  renderCurrentVerse(scripture) {
    if (!scripture || !scripture.verses || scripture.verses.length === 0) return;

    const verseIndex = this.currentVerseIndex % scripture.verses.length;
    const verse = scripture.verses[verseIndex];

    const labelElem = document.getElementById('currentVerseLabel');
    const sanskritElem = document.getElementById('verseSanskritText');
    const translitElem = document.getElementById('verseTranslitText');
    const meaningElem = document.getElementById('verseMeaningText');

    if (labelElem) labelElem.textContent = verse.label || `Verse ${verse.no || (verseIndex + 1)} of ${scripture.verses.length}`;
    if (sanskritElem) sanskritElem.innerHTML = (verse.sanskrit || scripture.sampleSanskrit || '').replace(/\n/g, '<br>');
    if (translitElem) translitElem.textContent = verse.translit || '';
    if (meaningElem) meaningElem.textContent = verse.meaning || scripture.desc || '';
  },

  changeVerse(delta) {
    const scripture = ScriptureService.getScriptureById(StorageService.getActiveScriptureId());
    if (!scripture.verses || scripture.verses.length === 0) return;

    const total = scripture.verses.length;
    this.currentVerseIndex = (this.currentVerseIndex + delta + total) % total;
    this.renderCurrentVerse(scripture);
  },

  setTargetGoal(newGoal) {
    const goal = parseInt(newGoal, 10) || 108;
    const student = StorageService.getCurrentStudent();
    const activeSecId = StorageService.getActiveScriptureId();

    if (student && student.sections && student.sections[activeSecId]) {
      student.sections[activeSecId].pledged = goal;
      student.sections[activeSecId].remaining = Math.max(0, goal - (student.sections[activeSecId].completed || 0));
      StorageService.setCurrentStudent(student);
      
      const roster = StorageService.getRoster();
      const idx = roster.findIndex(s => s.id === student.id);
      if (idx !== -1) {
        roster[idx].sections = student.sections;
        StorageService.saveRoster(roster);
      }
    }

    this.targetGoal = goal;
    this.updateDisplay();
    window.showToast(`Pledged Goal for "${activeSecId}" updated to ${goal}`, 'success');
  }
};
