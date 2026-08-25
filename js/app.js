/**
 * app.js - Main Application Orchestrator & View Controller
 * Raja Rajeshwari Sampradaya Pathashala | Sahasra Parayana Yagnam
 */

import { StorageService } from './storage.js';
import { AuthService } from './auth.js';
import { AudioService } from './audio.js';
import { CounterService } from './counter.js';
import { ScriptureService } from './scriptures.js';
import { AnalyticsService } from './analytics.js';
import { CertificateService } from './certificate.js';
import { RosterService } from './roster.js';
import { ZoomSessionService } from './zoom_session.js';
import { GroupSignupsService } from './group_signups.js';

// Global Toast System
window.showToast = function(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icon = type === 'success' ? '✓' : type === 'error' ? '⚠️' : 'ℹ️';
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

class SahasraParayanaApp {
  constructor() {
    this.currentView = 'counterView';
  }

  init() {
    // 1. Initialize Audio Engine
    AudioService.init();

    // 2. Initialize Auth System
    AuthService.init(
      (student) => this.onStudentLoggedIn(student),
      () => this.onStudentLoggedOut()
    );

    // 3. Initialize Counter System
    CounterService.init(() => {
      AnalyticsService.renderAll();
      CertificateService.renderCertificateData();
      ZoomSessionService.renderZoomParticipantBoard();
    });

    // 4. Initialize Zoom Session Engine & Analytics
    ZoomSessionService.init();
    AnalyticsService.init();
    CertificateService.init();

    // 5. Bind Navigation & UI Controls
    this.bindNavigation();
    this.bindHeaderControls();
    this.bindModals();
    this.bindQuickSubmitView();
    this.bindRosterUpload();
    this.bindZenMode();
    this.initTheme();

    // 6. Trigger Action Mode: Auto-Sync with Live Google Sheet on Launch
    const liveSheetUrl = StorageService.getGoogleSheetUrl();
    if (liveSheetUrl) {
      RosterService.syncWithGoogleSheet(liveSheetUrl)
        .then((res) => {
          console.log(`[AutoSync] Live Google Sheet Synced: ${res.total} students (${res.added} new) loaded.`);
          AnalyticsService.renderAll();
          ZoomSessionService.renderZoomParticipantBoard();
          RosterService.renderRosterTable();
        })
        .catch((e) => {
          console.warn("[AutoSync] Background sheet sync skipped:", e.message || e);
        });
    }

    console.log("Raja Rajeshwari Pathashala - Sahasra Parayana Yagnam Initialized.");
  }

  onStudentLoggedIn(student) {
    document.getElementById('authGatewayView').style.display = 'none';
    this.switchView('counterView');
    CounterService.loadState();
    CounterService.updateDisplay();
    AnalyticsService.renderAll();
    CertificateService.renderCertificateData();
    ZoomSessionService.renderZoomParticipantBoard();
    ZoomSessionService.updateZoomLinkUI();
    this.renderQuickSubmitTable();

    // Show authenticated Join Zoom button
    const joinBtn = document.getElementById('headerJoinZoomBtn');
    if (joinBtn) joinBtn.style.display = 'inline-flex';
  }

  onStudentLoggedOut() {
    document.querySelectorAll('.app-view').forEach(v => v.style.display = 'none');
    document.getElementById('authGatewayView').style.display = 'flex';
    document.getElementById('mainNavigation').style.display = 'none';
    document.getElementById('studentProfileWidget').style.display = 'none';
    
    // Hide Join Zoom button when logged out
    const joinBtn = document.getElementById('headerJoinZoomBtn');
    if (joinBtn) joinBtn.style.display = 'none';
  }

  bindNavigation() {
    // 1. Primary 2 Modes (Individual vs Group Parayana)
    const btnInd = document.getElementById('btnModeIndividual');
    const btnGrp = document.getElementById('btnModeGroup');
    const trackInd = document.getElementById('subTrackIndividual');
    const trackGrp = document.getElementById('subTrackGroup');

    if (btnInd && btnGrp) {
      btnInd.addEventListener('click', () => {
        btnInd.classList.add('active');
        btnGrp.classList.remove('active');
        if (trackInd) trackInd.style.display = 'flex';
        if (trackGrp) trackGrp.style.display = 'none';

        // Individual mode is strictly locked to Gayatri Japam
        StorageService.setActiveScriptureId('gayatri-japam');
        CounterService.updateDisplay();

        // Select first active tab in Individual track
        trackInd.querySelector('.nav-tab')?.click();
      });

      btnGrp.addEventListener('click', () => {
        btnGrp.classList.add('active');
        btnInd.classList.remove('active');
        if (trackGrp) trackGrp.style.display = 'flex';
        if (trackInd) trackInd.style.display = 'none';

        // Group mode uses the Host-selected active topic
        StorageService.setActiveScriptureId(StorageService.getActiveGroupTopicId());
        CounterService.updateDisplay();

        // Select first active tab in Group track
        trackGrp.querySelector('.nav-tab')?.click();
      });
    }

    // 2. Sub-Track Tabs
    const tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const parentTrack = tab.closest('.sub-mode-track');
        if (parentTrack) {
          parentTrack.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        }
        tab.classList.add('active');
        const viewId = tab.getAttribute('data-view');
        this.switchView(viewId);
      });
    });
  }

  switchView(viewId) {
    this.currentView = viewId;
    document.querySelectorAll('.app-view').forEach(v => v.style.display = 'none');
    
    const target = document.getElementById(viewId);
    if (target) {
      target.style.display = 'block';
    }

    // Refresh view components
    if (viewId === 'scripturesView') {
      ScriptureService.renderScripturesGrid(
        StorageService.getActiveScriptureId(),
        (newId) => {
          CounterService.updateDisplay();
          this.switchView('counterView');
          document.querySelectorAll('.nav-tab').forEach(t => {
            t.classList.toggle('active', t.getAttribute('data-view') === 'counterView');
          });
          window.showToast("Topic selected for chanting!", "success");
        }
      );
    } else if (viewId === 'zoomHostView') {
      ZoomSessionService.renderZoomParticipantBoard();
    } else if (viewId === 'groupSignupsView') {
      GroupSignupsService.renderGroupSignupsView();
    } else if (viewId === 'quickSubmitView') {
      this.renderQuickSubmitTable();
    } else if (viewId === 'cohortView') {
      AnalyticsService.renderCohortMahaYajna();
      AnalyticsService.renderLeaderboard();
      AnalyticsService.renderSectionalCards();
    } else if (viewId === 'certificateView') {
      CertificateService.renderCertificateData();
    }
  }

  bindHeaderControls() {
    // 1. Tanpura Toggle Button
    const tanpuraBtn = document.getElementById('tanpuraDroneBtn');
    if (tanpuraBtn) {
      tanpuraBtn.addEventListener('click', () => {
        const isPlaying = AudioService.toggleTanpuraDrone();
        tanpuraBtn.classList.toggle('active', isPlaying);
        window.showToast(isPlaying ? "🪕 Meditative Tanpura drone started" : "🪕 Tanpura drone paused", "info");
      });
    }

    // 2. Sound Bell Toggle Button
    const soundBtn = document.getElementById('soundChimeBtn');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        const settings = StorageService.getSettings();
        settings.bellEnabled = !settings.bellEnabled;
        StorageService.saveSettings(settings);
        soundBtn.classList.toggle('active', settings.bellEnabled);
        window.showToast(settings.bellEnabled ? "🔔 Temple bell sound enabled" : "🔕 Sound muted", "info");
      });
    }

    // 3. Theme Toggle Button
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        themeBtn.querySelector('.btn-icon').textContent = newTheme === 'dark' ? '☀️' : '🌙';
        
        const settings = StorageService.getSettings();
        settings.theme = newTheme;
        StorageService.saveSettings(settings);
      });
    }

    // 4. Switch Scripture button in Counter Header
    const switchScBtn = document.getElementById('switchScriptureBtn');
    if (switchScBtn) {
      switchScBtn.addEventListener('click', () => {
        document.querySelector('[data-view="scripturesView"]')?.click();
      });
    }

    // 5. Open Certificate from Dropdown Menu
    const openCertBtn = document.getElementById('openCertificateFromMenuBtn');
    if (openCertBtn) {
      openCertBtn.addEventListener('click', () => {
        document.querySelector('[data-view="certificateView"]')?.click();
      });
    }

    // 6. Open Quick Submit from Menu
    const openQuickSubmitBtn = document.getElementById('openZoomSubmitFromMenuBtn');
    if (openQuickSubmitBtn) {
      openQuickSubmitBtn.addEventListener('click', () => {
        document.querySelector('[data-view="quickSubmitView"]')?.click();
      });
    }

    // 7. Search in Zoom Host Command Center
    const searchZoomInput = document.getElementById('searchZoomParticipantsInput');
    if (searchZoomInput) {
      searchZoomInput.addEventListener('input', (e) => {
        ZoomSessionService.renderZoomParticipantBoard(e.target.value);
      });
    }
  }

  initTheme() {
    const settings = StorageService.getSettings();
    document.documentElement.setAttribute('data-theme', settings.theme || 'dark');
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.querySelector('.btn-icon').textContent = settings.theme === 'light' ? '🌙' : '☀️';
    }
  }

  // 1-Tap Quick Submit Screen for Chanters
  bindQuickSubmitView() {
    const submitAllBtn = document.getElementById('btnSubmitAllZoomCounts');
    if (submitAllBtn) {
      submitAllBtn.addEventListener('click', () => {
        const student = StorageService.getCurrentStudent();
        if (!student) {
          window.showToast("Please sign in first", "error");
          return;
        }

        const inputs = document.querySelectorAll('.zoom-quick-input');
        let anySubmitted = false;

        inputs.forEach(input => {
          const val = parseInt(input.value, 10);
          const topicId = input.getAttribute('data-topic');
          if (val && val > 0) {
            if (ZoomSessionService.submitSessionChants(student.id, topicId, val, false)) {
              anySubmitted = true;
              input.value = '';
            }
          }
        });

        if (anySubmitted) {
          this.renderQuickSubmitTable();
          CounterService.updateDisplay();
          AnalyticsService.renderAll();
          CertificateService.renderCertificateData();
          window.showToast("🎉 All section counts submitted successfully!", "success");
        } else {
          window.showToast("Please enter counts in at least one section", "info");
        }
      });
    }
  }

  renderQuickSubmitTable() {
    const student = StorageService.getCurrentStudent();
    if (!student) return;

    const nameElem = document.getElementById('quickSubmitChanterName');
    const gotraElem = document.getElementById('quickSubmitChanterGotra');
    const tbody = document.getElementById('quickSubmitTableBody');

    if (nameElem) nameElem.textContent = student.name;
    if (gotraElem) gotraElem.textContent = `Gotra: ${student.gotra || 'Veda Gotra'} (Event Purnahuti Sankalpam)`;

    const sections = [
      { id: "gayatri-japam", title: "Personal Shloka Gayatri Japam", schedule: "Daily" },
      { id: "karthika-masam", title: "Saturday 1 - Karthika Masam Stotras", schedule: "Saturday 1" },
      { id: "vishnu-sahasranamam", title: "Saturday 2 - Vishnu Sahasranamam", schedule: "Saturday 2" },
      { id: "devi-navaratri", title: "Sunday 1 - Devi Navaratri Stotras", schedule: "Sunday 1" },
      { id: "lalitha-sahasranamam", title: "Sunday 2 - Lalitha Sahasra Namam", schedule: "Sunday 2" }
    ];

    if (tbody) {
      tbody.innerHTML = sections.map(sec => {
        const secData = student.sections?.[sec.id] || { pledged: 0, completed: 0, remaining: 0 };
        const p = secData.pledged || 0;
        const c = secData.completed || 0;
        const r = Math.max(0, p - c);

        return `
          <tr>
            <td>
              <span class="badge-subtle" style="font-size: 0.68rem; color: var(--gold-light);">${sec.schedule}</span>
              <strong style="display: block; font-size: 0.9rem; margin-top: 0.2rem;">${sec.title}</strong>
            </td>
            <td><strong class="font-mono">${p.toLocaleString()}</strong></td>
            <td><span class="font-mono" style="color: var(--emerald-success); font-weight: 700;">${c.toLocaleString()}</span></td>
            <td><span class="font-mono" style="color: var(--gold-primary);">${r.toLocaleString()}</span></td>
            <td>
              <div class="quick-input-group">
                <input type="number" class="form-control form-control-sm font-mono zoom-quick-input" data-topic="${sec.id}" placeholder="+ count" min="1" style="max-width: 100px;">
                <button type="button" class="btn-secondary-outline btn-sm" onclick="this.previousElementSibling.value=10">+10</button>
                <button type="button" class="btn-secondary-outline btn-sm" onclick="this.previousElementSibling.previousElementSibling.value=108">+108</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
  }

  bindModals() {
    // 1. Roster Modal
    const rosterModal = document.getElementById('rosterModal');
    const openRosterBtn = document.getElementById('openRosterModalBtn');
    const authOpenRosterBtn = document.getElementById('authOpenRosterBtn');
    const closeRosterBtn = document.getElementById('closeRosterModalBtn');
    const saveRosterCloseBtn = document.getElementById('saveRosterCloseBtn');

    const openRoster = () => {
      if (rosterModal) {
        rosterModal.style.display = 'flex';
        RosterService.renderRosterTable();
      }
    };

    if (openRosterBtn) openRosterBtn.addEventListener('click', openRoster);
    if (authOpenRosterBtn) authOpenRosterBtn.addEventListener('click', openRoster);
    if (closeRosterBtn) closeRosterBtn.addEventListener('click', () => rosterModal.style.display = 'none');
    if (saveRosterCloseBtn) saveRosterCloseBtn.addEventListener('click', () => {
      rosterModal.style.display = 'none';
      AuthService.renderLoginRosterChips();
    });

    // 2. Goal Modal
    const goalModal = document.getElementById('goalModal');
    const editGoalBtn = document.getElementById('editTargetGoalBtn');
    const closeGoalBtn = document.getElementById('closeGoalModalBtn');
    const cancelGoalBtn = document.getElementById('cancelGoalBtn');
    const saveGoalBtn = document.getElementById('saveGoalBtn');
    const targetCountInput = document.getElementById('targetCountInput');

    if (editGoalBtn) {
      editGoalBtn.addEventListener('click', () => {
        if (targetCountInput) targetCountInput.value = CounterService.targetGoal;
        if (goalModal) goalModal.style.display = 'flex';
      });
    }

    if (closeGoalBtn) closeGoalBtn.addEventListener('click', () => goalModal.style.display = 'none');
    if (cancelGoalBtn) cancelGoalBtn.addEventListener('click', () => goalModal.style.display = 'none');

    document.querySelectorAll('.preset-goal-chips .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-goal');
        if (targetCountInput) targetCountInput.value = val;
      });
    });

    if (saveGoalBtn) {
      saveGoalBtn.addEventListener('click', () => {
        const val = targetCountInput?.value;
        if (val) {
          CounterService.setTargetGoal(val);
          goalModal.style.display = 'none';
        }
      });
    }

    // 3. Custom Scripture Modal (Host Only)
    const createNewBtn = document.getElementById('createNewScriptureBtn');
    if (createNewBtn) {
      createNewBtn.addEventListener('click', () => {
        if (!StorageService.isHostAdmin()) {
          window.showToast("🔒 Only Hosts / Admins can create custom Parayanas. Please unlock Host Mode with PIN 108.", "error");
          return;
        }

        const title = prompt("Enter title of custom prayer / grantha:");
        if (title && title.trim()) {
          const goal = parseInt(prompt("Enter daily target recitation count:", "108"), 10) || 108;
          const newScripture = {
            id: `custom-${Date.now()}`,
            title: title.trim(),
            hindiTitle: title.trim(),
            author: "Raja Rajeshwari Sampradaya Pathashala",
            category: "Custom",
            icon: "📜",
            totalVerses: goal,
            defaultGoal: goal,
            desc: "Custom parayana sadhana.",
            sampleSanskrit: title.trim(),
            verses: [{ no: 1, label: "Section 1", sanskrit: title.trim(), translit: title.trim(), meaning: "Custom prayer." }]
          };
          StorageService.saveCustomScripture(newScripture);
          StorageService.setActiveScriptureId(newScripture.id);
          window.showToast(`"${title}" added to your scripture library by Host!`, "success");
          ScriptureService.renderScripturesGrid(newScripture.id, () => {
            CounterService.updateDisplay();
            this.switchView('counterView');
          });
        }
      });
    }

    // 4. Host Scripture Editor Modal Binding
    const scModal = document.getElementById('scriptureEditorModal');
    const closeScBtn = document.getElementById('closeScriptureEditorModalBtn');
    const cancelScBtn = document.getElementById('cancelScriptureEditorBtn');
    const saveScBtn = document.getElementById('saveScriptureEditorBtn');

    if (closeScBtn) closeScBtn.addEventListener('click', () => scModal.style.display = 'none');
    if (cancelScBtn) cancelScBtn.addEventListener('click', () => scModal.style.display = 'none');

    if (saveScBtn) {
      saveScBtn.addEventListener('click', () => {
        const id = document.getElementById('editScriptureIdInput')?.value;
        const title = document.getElementById('editScriptureTitleInput')?.value;
        const hindiTitle = document.getElementById('editScriptureHindiInput')?.value;
        const schedule = document.getElementById('editScriptureScheduleInput')?.value;
        const desc = document.getElementById('editScriptureDescInput')?.value;
        const sanskrit = document.getElementById('editScriptureSanskritInput')?.value;
        const translit = document.getElementById('editScriptureTranslitInput')?.value;
        const meaning = document.getElementById('editScriptureMeaningInput')?.value;

        if (!title || !title.trim()) {
          window.showToast("Please enter a valid scripture title", "error");
          return;
        }

        const existing = ScriptureService.getScriptureById(id) || {};
        const updated = {
          ...existing,
          id: id,
          title: title.trim(),
          hindiTitle: (hindiTitle || '').trim(),
          schedule: (schedule || '').trim(),
          desc: (desc || '').trim(),
          sampleSanskrit: sanskrit,
          verses: [
            {
              no: 1,
              label: `${title.trim()} (Primary Verse)`,
              sanskrit: sanskrit,
              translit: translit,
              meaning: meaning
            }
          ]
        };

        StorageService.saveEditedScripture(updated);
        scModal.style.display = 'none';
        ScriptureService.renderScripturesGrid(id);
        CounterService.updateDisplay();
        window.showToast(`✅ "${title}" updated successfully by Host!`, "success");
      });
    }
  }

  bindRosterUpload() {
    const fileInput = document.getElementById('rosterFileInput');
    const browseBtn = document.getElementById('browseFileBtn');
    const dropZone = document.getElementById('rosterDropZone');
    const sampleCsvBtn = document.getElementById('downloadSampleCsvBtn');
    const resetDemoBtn = document.getElementById('resetDemoRosterBtn');
    const searchInput = document.getElementById('searchRosterInput');

    if (browseBtn && fileInput) {
      browseBtn.addEventListener('click', () => fileInput.click());
    }

    if (sampleCsvBtn) {
      sampleCsvBtn.addEventListener('click', () => RosterService.downloadSampleCsv());
    }

    if (resetDemoBtn) {
      resetDemoBtn.addEventListener('click', () => {
        if (confirm("Reset to the official 53 chanters spreadsheet data?")) {
          StorageService.resetRosterToDemo();
          RosterService.renderRosterTable();
          AuthService.renderLoginRosterChips();
          ZoomSessionService.renderZoomParticipantBoard();
          window.showToast("Reset to official 53 chanters sheet.", "info");
        }
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        RosterService.renderRosterTable(e.target.value);
      });
    }

    const handleFile = (file) => {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        const students = RosterService.parseCsv(text);
        if (students.length > 0) {
          StorageService.saveRoster(students);
          RosterService.renderRosterTable();
          AuthService.renderLoginRosterChips();
          ZoomSessionService.renderZoomParticipantBoard();
          window.showToast(`🎉 Successfully loaded ${students.length} chanters from ${file.name}!`, "success");
        } else {
          window.showToast("Could not parse file. Please upload .CSV file with Chanter Name & Mobile.", "error");
        }
      };
      reader.readAsText(file);
    };

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        handleFile(e.target.files[0]);
      });
    }

    // Google Sheets Live Sync Binding
    const syncGoogleSheetBtn = document.getElementById('syncGoogleSheetBtn');
    const sheetUrlInput = document.getElementById('googleSheetSyncUrlInput');
    const openSheetLinkBtn = document.getElementById('openGoogleSheetLinkBtn');

    if (sheetUrlInput) {
      sheetUrlInput.value = StorageService.getGoogleSheetUrl();
    }

    if (syncGoogleSheetBtn) {
      syncGoogleSheetBtn.addEventListener('click', async () => {
        const url = sheetUrlInput ? sheetUrlInput.value.trim() : '';
        if (!url) {
          window.showToast("Please enter a Google Sheet URL or Publish CSV link.", "error");
          return;
        }

        syncGoogleSheetBtn.disabled = true;
        syncGoogleSheetBtn.textContent = "⏳ Syncing...";

        try {
          const result = await RosterService.syncWithGoogleSheet(url);
          window.showToast(`🎉 Google Sheet Synced! Total ${result.total} chanters (${result.added} new enrolled, ${result.updated} updated).`, "success");
          ZoomSessionService.renderZoomParticipantBoard();
        } catch (err) {
          window.showToast(`Sync Failed: ${err.message || err}`, "error");
        } finally {
          syncGoogleSheetBtn.disabled = false;
          syncGoogleSheetBtn.textContent = "🔄 Sync from Google Sheet";
        }
      });
    }

    if (openSheetLinkBtn) {
      openSheetLinkBtn.addEventListener('click', (e) => {
        const url = sheetUrlInput?.value || StorageService.getGoogleSheetUrl();
        if (url) {
          openSheetLinkBtn.href = url.replace('/export?format=csv', '/edit');
        }
      });
    }

    // New Student Registration Modal Bindings
    const newStuModal = document.getElementById('newStudentModal');
    const openNewStuBtn = document.getElementById('openNewStudentEnrollBtn');
    const openManualAddBtn = document.getElementById('openManualAddStudentBtn');
    const closeNewStuBtn = document.getElementById('closeNewStudentModalBtn');
    const cancelNewStuBtn = document.getElementById('cancelNewStudentBtn');
    const newStuForm = document.getElementById('newStudentEnrollForm');

    const openNewStudentModal = () => {
      if (newStuForm) newStuForm.reset();
      const pledgeIn = document.getElementById('newStudentGayatriPledge');
      if (pledgeIn) pledgeIn.value = 1000;
      if (newStuModal) newStuModal.style.display = 'flex';
    };

    if (openNewStuBtn) openNewStuBtn.addEventListener('click', openNewStudentModal);
    if (openManualAddBtn) openManualAddBtn.addEventListener('click', openNewStudentModal);
    if (closeNewStuBtn) closeNewStuBtn.addEventListener('click', () => newStuModal.style.display = 'none');
    if (cancelNewStuBtn) cancelNewStuBtn.addEventListener('click', () => newStuModal.style.display = 'none');

    if (newStuForm) {
      newStuForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('newStudentName')?.value;
        const mobile = document.getElementById('newStudentMobile')?.value;
        const gotra = document.getElementById('newStudentGotra')?.value;
        const email = document.getElementById('newStudentEmail')?.value;
        const pledgeGayatri = document.getElementById('newStudentGayatriPledge')?.value;

        const res = StorageService.enrollNewStudent({
          name: name,
          mobile: mobile,
          gotra: gotra,
          gmail: email,
          pledgeGayatri: pledgeGayatri
        });

        if (res.success) {
          if (newStuModal) newStuModal.style.display = 'none';
          RosterService.renderRosterTable();
          ZoomSessionService.renderZoomParticipantBoard();

          // Auto complete login for new student
          AuthService.completeLogin(res.student);
          window.showToast(`🎉 Welcome ${res.student.name}! You are registered as Chanter ${res.student.rollNo}.`, "success");
        } else {
          window.showToast(res.message || "Registration failed. Check details.", "error");
        }
      });
    }

    if (dropZone) {
      ['dragenter', 'dragover'].forEach(name => {
        dropZone.addEventListener(name, (e) => {
          e.preventDefault();
          dropZone.classList.add('dragover');
        });
      });

      ['dragleave', 'drop'].forEach(name => {
        dropZone.addEventListener(name, (e) => {
          e.preventDefault();
          dropZone.classList.remove('dragover');
        });
      });

      dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length > 0) {
          handleFile(files[0]);
        }
      });
    }

    // Delegate Quick Login click in roster table
    document.getElementById('rosterTableBody')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.quick-login-stu-btn');
      if (btn) {
        const stuId = btn.getAttribute('data-stu-id');
        const student = StorageService.getRoster().find(s => s.id === stuId);
        if (student) {
          document.getElementById('rosterModal').style.display = 'none';
          AuthService.completeLogin(student);
        }
      }
    });
  }

  bindZenMode() {
    const zenBtn = document.getElementById('toggleZenModeBtn');
    const zenBar = document.getElementById('zenFloatingBar');
    const exitZenBtn = document.getElementById('exitZenModeBtn');
    const appHeader = document.getElementById('appHeader');
    const sidePanel = document.querySelector('.counter-side-panel');
    const counterHeader = document.querySelector('.counter-header-bar');
    const zenStudentTag = document.getElementById('zenStudentTag');

    const enterZen = () => {
      if (appHeader) appHeader.style.display = 'none';
      if (sidePanel) sidePanel.style.display = 'none';
      if (counterHeader) counterHeader.style.display = 'none';
      if (zenBar) zenBar.style.display = 'flex';
      
      const student = StorageService.getCurrentStudent();
      if (zenStudentTag) zenStudentTag.textContent = `🧘 ${student?.name || 'Chanter'} (${student?.gotra || 'Gotra'}) - In Sacred Recitation`;
      
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
      window.showToast("Zen Mode activated. Tap the orb or press Spacebar.", "info");
    };

    const exitZen = () => {
      if (appHeader) appHeader.style.display = 'block';
      if (sidePanel) sidePanel.style.display = 'flex';
      if (counterHeader) counterHeader.style.display = 'flex';
      if (zenBar) zenBar.style.display = 'none';

      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    };

    if (zenBtn) zenBtn.addEventListener('click', enterZen);
    if (exitZenBtn) exitZenBtn.addEventListener('click', exitZen);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new SahasraParayanaApp();
  app.init();
});
