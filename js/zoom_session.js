/**
 * zoom_session.js - Live Zoom Parayana Session Coordinator & Anti-Duplication Engine
 * Raja Rajeshwari Sampradaya Pathashala | Sahasra Parayana Yagnam
 */

import { StorageService } from './storage.js';

export const ZoomSessionService = {
  activeSessionId: null,

  init() {
    this.ensureActiveSession();
    this.updateZoomLinkUI();
    this.updateHostVisibility();
    this.bindEvents();
  },

  ensureActiveSession() {
    const todayStr = new Date().toISOString().slice(0, 10);
    const dayOfWeek = new Date().getDay(); // 0=Sun, 6=Sat
    let sessionTag = "Daily-Gayatri";
    if (dayOfWeek === 6) sessionTag = "Saturday-Karthika-Vishnu";
    else if (dayOfWeek === 0) sessionTag = "Sunday-Devi-Lalitha";

    this.activeSessionId = `ZoomSession-${todayStr}-${sessionTag}`;
    
    // Update active session badge in UI
    const sessionLabel = document.getElementById('zoomSessionIdDisplay');
    if (sessionLabel) {
      sessionLabel.textContent = this.activeSessionId;
    }
  },

  updateZoomLinkUI() {
    const config = StorageService.getZoomConfig();
    const isLive = StorageService.isZoomLive();
    
    // 1. Update Host Broadcast Card Controls
    const hostToggle = document.getElementById('hostZoomLiveToggle');
    const hostBadge = document.getElementById('hostBroadcastBadge');
    const hostDot = document.getElementById('hostStatusDot');
    const hostStatusText = document.getElementById('hostStatusText');
    const hostTitle = document.getElementById('hostBroadcastTitle');
    const hostDesc = document.getElementById('hostBroadcastDesc');
    const hostToggleLabel = document.getElementById('hostToggleStateText');

    if (hostToggle) {
      hostToggle.checked = isLive;
    }
    if (hostBadge) {
      hostBadge.className = isLive ? 'broadcast-status-badge badge-live' : 'broadcast-status-badge badge-offline';
    }
    if (hostDot) {
      hostDot.textContent = isLive ? '🔴' : '⚪';
    }
    if (hostStatusText) {
      hostStatusText.textContent = isLive ? 'LIVE BROADCAST ACTIVE' : 'SESSION IS OFFLINE';
    }
    if (hostTitle) {
      hostTitle.textContent = isLive 
        ? 'Zoom Session is LIVE NOW (Chanters Can Join)' 
        : `Chanters See: Session Not Started (Scheduled: ${config.schedule})`;
    }
    if (hostDesc) {
      hostDesc.textContent = isLive
        ? 'Students are currently able to tap Join Zoom and enter the meeting room.'
        : 'Chanters cannot join until you toggle this switch ON. They see your scheduled timings.';
    }
    if (hostToggleLabel) {
      hostToggleLabel.textContent = isLive ? 'END LIVE BROADCAST' : 'GO LIVE NOW';
      hostToggleLabel.style.color = isLive ? '#EF4444' : '#10B981';
    }

    // 2. Update Header Live Zoom Pill (Strictly ONLY shown when session is in LIVE ZOOM)
    const zoomPill = document.getElementById('zoomActivePill');
    if (zoomPill) {
      zoomPill.style.display = isLive ? 'inline-flex' : 'none';
    }

    // 3. Update Host Topic Selector Buttons
    const activeTopicId = StorageService.getActiveGroupTopicId();
    const topicButtons = document.querySelectorAll('.host-topic-btn');
    const activeChip = document.getElementById('hostActiveTopicChip');

    const topicLabels = {
      'karthika-masam': 'Saturday 1: 10 Shiva–Vishnu Stotras',
      'vishnu-sahasranamam': 'Saturday 2: Sri Vishnu Sahasranama',
      'devi-navaratri': 'Sunday 1: 9 Devi Stotras (Navaratri)',
      'lalitha-sahasranamam': 'Sunday 2: Sri Lalitha Sahasranama'
    };

    if (activeChip) {
      activeChip.textContent = `Active: ${topicLabels[activeTopicId] || activeTopicId}`;
    }

    topicButtons.forEach(btn => {
      const tid = btn.getAttribute('data-topic');
      btn.classList.toggle('active', tid === activeTopicId);
    });

    // 4. Update Dashboard Live Callout Card
    const calloutCard = document.getElementById('liveZoomCalloutCard');
    const mainJoinBtn = document.getElementById('mainJoinZoomBtn');

    if (calloutCard) {
      calloutCard.className = isLive ? 'live-zoom-callout-card live-active' : 'live-zoom-callout-card scheduled-standby';
      
      if (isLive) {
        calloutCard.innerHTML = `
          <div class="zoom-callout-left">
            <div class="zoom-live-badge-row">
              <span class="zoom-live-tag"><span class="pulse-red-dot"></span> LIVE ZOOM PARAYANA ACTIVE</span>
              <span class="zoom-schedule-badge">Session In Progress</span>
            </div>
            <h3 class="zoom-callout-title">🔱 Śiva–Viṣṇu & 🌺 Devī Sahasra Pārāyaṇa</h3>
            <p class="zoom-callout-sub">3 Lead Chanters on UNMUTE • All other chanters chant along on MUTE.</p>
          </div>
          <a href="${config.url || 'https://zoom.us'}" target="_blank" rel="noopener" class="btn-join-zoom-large live-state" id="mainJoinZoomBtn" title="Click to Join Live Zoom Session">
            <span class="zoom-cam-big-icon">📹</span>
            <div class="zoom-btn-content">
              <strong class="zoom-btn-title">JOIN LIVE ZOOM SESSION NOW</strong>
              <small class="zoom-btn-sub">Pathashala Zoom Room is OPEN</small>
            </div>
            <span class="zoom-arrow-big">→</span>
          </a>
        `;
      } else {
        calloutCard.innerHTML = `
          <div class="zoom-callout-left">
            <div class="zoom-live-badge-row">
              <span class="zoom-scheduled-tag"><span class="standby-clock-icon">⏳</span> SESSION NOT YET STARTED</span>
              <span class="zoom-schedule-badge">Scheduled at: ${config.schedule}</span>
            </div>
            <h3 class="zoom-callout-title">🔱 Śiva–Viṣṇu & 🌺 Devī Sahasra Pārāyaṇa</h3>
            <p class="zoom-callout-sub">The host has not opened the Zoom room yet. It will open at the scheduled time: <strong>${config.schedule}</strong>.</p>
          </div>
          <button type="button" class="btn-join-zoom-large standby-state" id="mainJoinZoomStandbyBtn" title="Session Not Started Yet">
            <span class="zoom-cam-big-icon">⏳</span>
            <div class="zoom-btn-content">
              <strong class="zoom-btn-title">SESSION NOT STARTED YET</strong>
              <small class="zoom-btn-sub">Scheduled at: ${config.schedule}</small>
            </div>
            <span class="zoom-info-icon">ℹ️</span>
          </button>
        `;

        const standbyBtn = document.getElementById('mainJoinZoomStandbyBtn');
        if (standbyBtn) {
          standbyBtn.addEventListener('click', () => {
            this.showScheduledNotice(config.schedule);
          });
        }
      }
    }
  },

  showScheduledNotice(scheduleText) {
    window.showToast(`⏳ Zoom Parayana session is not yet started. Scheduled at: ${scheduleText}. The host will open the room soon!`, 'info');
  },

  updateHostVisibility() {
    const isHost = StorageService.isHostAdmin();
    const hostNavTab = document.getElementById('zoomHostNavTab');
    const hostBadge = document.getElementById('dropdownHostBadge');
    const editLinkMenuBtn = document.getElementById('openZoomLinkEditorBtn');
    const unlockMenuBtn = document.getElementById('openHostAdminUnlockBtn');
    const createCustomBtn = document.getElementById('createNewScriptureBtn');

    if (hostNavTab) {
      hostNavTab.style.display = isHost ? 'inline-flex' : 'none';
    }
    if (hostBadge) {
      hostBadge.style.display = isHost ? 'block' : 'none';
    }
    if (editLinkMenuBtn) {
      editLinkMenuBtn.style.display = isHost ? 'block' : 'none';
    }
    if (createCustomBtn) {
      createCustomBtn.style.display = isHost ? 'inline-flex' : 'none';
    }
    if (unlockMenuBtn) {
      unlockMenuBtn.textContent = isHost ? '🔒 Lock / Exit Host Mode' : '👑 Host / Admin Mode (Enter PIN)';
    }
  },

  unlockHostMode(pin) {
    const validPins = ['108', '108108', 'yagnam', 'admin'];
    if (validPins.includes((pin || '').trim().toLowerCase())) {
      StorageService.setHostAdmin(true);
      this.updateHostVisibility();
      window.showToast("👑 Host / Admin Mode Unlocked! Zoom Host Command Center is now active.", "success");
      
      // Auto switch to host view
      const hostTab = document.getElementById('zoomHostNavTab');
      if (hostTab) {
        hostTab.click();
      }
      return true;
    } else {
      window.showToast("Incorrect Host PIN. Try 108.", "error");
      return false;
    }
  },

  lockHostMode() {
    StorageService.setHostAdmin(false);
    this.updateHostVisibility();
    
    // Switch away from host view if currently on it
    const counterTab = document.querySelector('[data-view="counterView"]');
    if (counterTab) counterTab.click();
    window.showToast("Host Mode locked. Regular Chanter view restored.", "info");
  },

  bindEvents() {
    // 0. Host Live Session Broadcast Toggle Switch
    const hostLiveToggle = document.getElementById('hostZoomLiveToggle');
    if (hostLiveToggle) {
      hostLiveToggle.addEventListener('change', (e) => {
        const isLive = e.target.checked;
        StorageService.setZoomLive(isLive);
        this.updateZoomLinkUI();
        if (isLive) {
          window.showToast("🟢 Zoom session is now LIVE! Chanters can join the meeting room.", "success");
        } else {
          const config = StorageService.getZoomConfig();
          window.showToast(`⚪ Zoom session is OFFLINE. Chanters see scheduled time: ${config.schedule}.`, "info");
        }
      });
    }

    // 0B. Host Select Active Parayana Topic Buttons
    const hostTopicBtns = document.querySelectorAll('.host-topic-btn');
    hostTopicBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const topicId = btn.getAttribute('data-topic');
        StorageService.setActiveGroupTopicId(topicId);
        this.updateZoomLinkUI();
        window.showToast("🎯 Today's Zoom Parayana Topic set successfully!", "success");
      });
    });

    // 0C. 1-Click Batch Chants Logger Presets & Execution
    const batchPresetBtns = document.querySelectorAll('.btn-preset-count');
    const batchInput = document.getElementById('hostBatchCountInput');
    batchPresetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        batchPresetBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.getAttribute('data-count');
        if (batchInput) batchInput.value = val;
      });
    });

    const executeBatchBtn = document.getElementById('execute1ClickBatchLogBtn');
    if (executeBatchBtn) {
      executeBatchBtn.addEventListener('click', () => {
        const count = parseInt(batchInput?.value || '1', 10) || 1;
        this.execute1ClickBatchLog(count);
      });
    }

    const toggleSelectAllBtn = document.getElementById('toggleSelectAllChantersBtn');
    if (toggleSelectAllBtn) {
      toggleSelectAllBtn.addEventListener('click', () => {
        this.toggleSelectAllChanters();
      });
    }

    // 1. Copy Zoom Chat Message Button
    const copyZoomBtn = document.getElementById('copyZoomChatInviteBtn');
    if (copyZoomBtn) {
      copyZoomBtn.addEventListener('click', () => {
        this.copyZoomChatInvite();
      });
    }

    // 2. Host Quick Log Modal Buttons
    const closeHostModalBtn = document.getElementById('closeHostLogModalBtn');
    const cancelHostLogBtn = document.getElementById('cancelHostLogBtn');
    const saveHostLogBtn = document.getElementById('saveHostLogBtn');
    const hostModal = document.getElementById('hostQuickLogModal');

    if (closeHostModalBtn) closeHostModalBtn.addEventListener('click', () => hostModal.style.display = 'none');
    if (cancelHostLogBtn) cancelHostLogBtn.addEventListener('click', () => hostModal.style.display = 'none');

    if (saveHostLogBtn) {
      saveHostLogBtn.addEventListener('click', () => {
        this.submitHostQuickLog();
      });
    }

    // 3. Export 19-Column Original Excel Sheet
    const exportOriginalBtn = document.getElementById('exportOriginal19ColExcelBtn');
    if (exportOriginalBtn) {
      exportOriginalBtn.addEventListener('click', () => {
        this.exportOriginal19ColumnExcel();
      });
    }

    // 4. Host PIN Modal Buttons
    const unlockBtn = document.getElementById('openHostAdminUnlockBtn');
    const pinModal = document.getElementById('hostPinUnlockModal');
    const closePinBtn = document.getElementById('closeHostPinModalBtn');
    const cancelPinBtn = document.getElementById('cancelHostPinBtn');
    const submitPinBtn = document.getElementById('submitHostPinBtn');
    const pinInput = document.getElementById('hostPinInput');

    if (unlockBtn) {
      unlockBtn.addEventListener('click', () => {
        if (StorageService.isHostAdmin()) {
          this.lockHostMode();
        } else {
          if (pinInput) pinInput.value = '';
          if (pinModal) pinModal.style.display = 'flex';
        }
      });
    }

    if (closePinBtn) closePinBtn.addEventListener('click', () => pinModal.style.display = 'none');
    if (cancelPinBtn) cancelPinBtn.addEventListener('click', () => pinModal.style.display = 'none');

    if (submitPinBtn) {
      submitPinBtn.addEventListener('click', () => {
        const pin = pinInput ? pinInput.value : '';
        if (this.unlockHostMode(pin)) {
          pinModal.style.display = 'none';
        }
      });
    }

    // 5. Zoom Link Editor Modal Buttons
    const editLinkBtn = document.getElementById('openEditZoomLinkModalBtn');
    const menuEditLinkBtn = document.getElementById('openZoomLinkEditorBtn');
    const linkModal = document.getElementById('zoomLinkEditorModal');
    const closeLinkBtn = document.getElementById('closeZoomLinkModalBtn');
    const cancelLinkBtn = document.getElementById('cancelZoomLinkBtn');
    const saveLinkBtn = document.getElementById('saveZoomLinkBtn');

    const openLinkEditor = () => {
      const config = StorageService.getZoomConfig();
      const urlIn = document.getElementById('zoomMeetingUrlInput');
      const idIn = document.getElementById('zoomMeetingIdInput');
      const passIn = document.getElementById('zoomPasscodeInput');
      const schedIn = document.getElementById('zoomScheduleInput');

      if (urlIn) urlIn.value = config.url || '';
      if (idIn) idIn.value = config.id || '';
      if (passIn) passIn.value = config.passcode || '';
      if (schedIn) schedIn.value = config.schedule || '';

      if (linkModal) linkModal.style.display = 'flex';
    };

    if (editLinkBtn) editLinkBtn.addEventListener('click', openLinkEditor);
    if (menuEditLinkBtn) menuEditLinkBtn.addEventListener('click', openLinkEditor);
    if (closeLinkBtn) closeLinkBtn.addEventListener('click', () => linkModal.style.display = 'none');
    if (cancelLinkBtn) cancelLinkBtn.addEventListener('click', () => linkModal.style.display = 'none');

    if (saveLinkBtn) {
      saveLinkBtn.addEventListener('click', () => {
        const url = document.getElementById('zoomMeetingUrlInput')?.value;
        const id = document.getElementById('zoomMeetingIdInput')?.value;
        const passcode = document.getElementById('zoomPasscodeInput')?.value;
        const schedule = document.getElementById('zoomScheduleInput')?.value;

        if (!url || !url.trim()) {
          window.showToast("Please enter a valid Zoom Meeting URL", "error");
          return;
        }

        StorageService.saveZoomConfig({ url, id, passcode, schedule });
        this.updateZoomLinkUI();
        if (linkModal) linkModal.style.display = 'none';
        window.showToast("✅ Zoom Meeting Link & Schedule updated for all chanters!", "success");
      });
    }
  },

  // Anti-Duplication Submission Validator
  submitSessionChants(chanterId, topicId, count, isHostEntry = false) {
    if (!chanterId || !topicId || !count || count <= 0) {
      window.showToast("Please select a topic and enter a valid count greater than 0", "error");
      return false;
    }

    const roster = StorageService.getRoster();
    const student = roster.find(s => s.id === chanterId || s.mobile === chanterId);
    if (!student) {
      window.showToast("Chanter not found in the Pathashala roster", "error");
      return false;
    }

    // Check for potential duplicate submission during this specific Zoom session
    const logs = StorageService.getLogs();
    const existingLog = logs.find(l => 
      l.studentId === student.id && 
      l.scriptureId === topicId && 
      l.sessionId === this.activeSessionId
    );

    if (existingLog && !isHostEntry) {
      const confirmAdd = confirm(
        `⚠️ Duplicate Check:\n${student.name} already submitted ${existingLog.count} chants for "${topicId}" in today's Zoom session.\n\nDo you want to ADD +${count} to your previous submission?`
      );
      if (!confirmAdd) {
        return false;
      }
    }

    // Sanity check for accidental extreme values
    if (count > 5000) {
      const confirmLarge = confirm(`Sanity Check: You are entering ${count} chants. Is this number correct?`);
      if (!confirmLarge) return false;
    }

    // Update Chanter Progress in Master Storage
    StorageService.updateCurrentStudentProgress(count, topicId);

    // Record with Zoom Session Audit Stamp
    StorageService.addRecitationLog({
      timestamp: new Date().toISOString(),
      sessionId: this.activeSessionId,
      studentId: student.id,
      studentName: student.name,
      gotra: student.gotra,
      scriptureId: topicId,
      count: count,
      loggedBy: isHostEntry ? "Host/Coordinator" : "Self-Chanter"
    });

    window.showToast(`✅ Recorded +${count} chants for ${student.name} (${topicId}) without duplicates!`, "success");
    return true;
  },

  // Host Quick Entry for Over-the-Mic Submissions
  openHostLogModal(chanterId) {
    const roster = StorageService.getRoster();
    const student = roster.find(s => s.id === chanterId);
    if (!student) return;

    const modal = document.getElementById('hostQuickLogModal');
    const nameElem = document.getElementById('hostModalChanterName');
    const gotraElem = document.getElementById('hostModalChanterGotra');
    const idInput = document.getElementById('hostModalChanterId');
    const countInput = document.getElementById('hostModalCountInput');

    if (nameElem) nameElem.textContent = student.name;
    if (gotraElem) gotraElem.textContent = `Gotra: ${student.gotra || 'Veda Gotra'}`;
    if (idInput) idInput.value = student.id;
    if (countInput) countInput.value = '';

    if (modal) modal.style.display = 'flex';
  },

  submitHostQuickLog() {
    const chanterId = document.getElementById('hostModalChanterId')?.value;
    const topicId = document.getElementById('hostModalTopicSelect')?.value;
    const count = parseInt(document.getElementById('hostModalCountInput')?.value, 10);

    if (this.submitSessionChants(chanterId, topicId, count, true)) {
      document.getElementById('hostQuickLogModal').style.display = 'none';
      this.renderZoomParticipantBoard();
    }
  },

  selectedChanters: new Set(),

  toggleSelectAllChanters() {
    const roster = StorageService.getRoster();
    const btn = document.getElementById('toggleSelectAllChantersBtn');
    if (this.selectedChanters.size === roster.length) {
      this.selectedChanters.clear();
      if (btn) btn.textContent = `✓ Select All (${roster.length})`;
    } else {
      roster.forEach(s => this.selectedChanters.add(s.id));
      if (btn) btn.textContent = `✓ Deselect All (${this.selectedChanters.size})`;
    }
    this.renderZoomParticipantBoard();
  },

  // 1-Click Mass Log for All Attending / Selected Chanters
  execute1ClickBatchLog(count = 1) {
    const roster = StorageService.getRoster();
    const topicId = StorageService.getActiveGroupTopicId();
    
    // If none explicitly selected, default to all chanters
    let targets = [];
    if (this.selectedChanters.size > 0) {
      targets = roster.filter(s => this.selectedChanters.has(s.id));
    } else {
      targets = roster;
    }

    if (targets.length === 0) {
      window.showToast("No chanters available to log.", "error");
      return;
    }

    const topicLabels = {
      'karthika-masam': 'Saturday 1: 10 Shiva–Vishnu Stotras',
      'vishnu-sahasranamam': 'Saturday 2: Sri Vishnu Sahasranama',
      'devi-navaratri': 'Sunday 1: 9 Devi Stotras',
      'lalitha-sahasranamam': 'Sunday 2: Sri Lalitha Sahasranama'
    };

    const confirmMsg = `⚡ 1-Click Session Log Confirmation:\n\nCredit +${count} recitation(s) for ALL ${targets.length} chanters in:\n"${topicLabels[topicId] || topicId}"?\n\nThis will update master counts for all attendees instantly.`;
    if (!confirm(confirmMsg)) return;

    let credited = 0;
    targets.forEach(student => {
      StorageService.updateChanterProgressById(student.id, count, topicId);
      StorageService.addRecitationLog({
        timestamp: new Date().toISOString(),
        sessionId: this.activeSessionId,
        studentId: student.id,
        studentName: student.name,
        gotra: student.gotra,
        scriptureId: topicId,
        count: count,
        loggedBy: "Host 1-Click Session Log"
      });
      credited++;
    });

    this.renderZoomParticipantBoard();
    window.showToast(`🎉 1-Click Success! Logged +${count} chant(s) for ${credited} chanters in ${topicLabels[topicId] || topicId}!`, "success");
  },

  // Render Live Zoom Participant Board (Screen-Share Friendly)
  renderZoomParticipantBoard(searchTerm = '') {
    const grid = document.getElementById('zoomParticipantsGrid');
    const submittedBadge = document.getElementById('zoomSubmittedCountBadge');
    const pendingBadge = document.getElementById('zoomPendingCountBadge');
    if (!grid) return;

    let roster = StorageService.getRoster();
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      roster = roster.filter(s => 
        (s.name && s.name.toLowerCase().includes(term)) ||
        (s.gotra && s.gotra.toLowerCase().includes(term)) ||
        (s.mobile && s.mobile.includes(term))
      );
    }

    const logs = StorageService.getLogs();
    const sessionLogs = logs.filter(l => l.sessionId === this.activeSessionId);
    const submittedStudentIds = new Set(sessionLogs.map(l => l.studentId));

    let submittedCount = 0;
    let pendingCount = 0;

    grid.innerHTML = roster.map(student => {
      const hasSubmitted = submittedStudentIds.has(student.id) || (student.todayCount > 0);
      const isSelected = this.selectedChanters.has(student.id) || (this.selectedChanters.size === 0);
      if (hasSubmitted) submittedCount++;
      else pendingCount++;

      return `
        <div class="zoom-chanter-card ${hasSubmitted ? 'submitted-active' : 'pending-active'} ${isSelected ? 'selected-for-batch' : ''}" data-stu-id="${student.id}">
          <div class="zoom-card-header">
            <input type="checkbox" class="chanter-batch-cbx" data-id="${student.id}" ${isSelected ? 'checked' : ''} title="Select for 1-Click Batch Credit">
            <span class="zoom-status-dot ${hasSubmitted ? 'dot-green' : 'dot-yellow'}"></span>
            <strong class="zoom-chanter-name">${student.name}</strong>
          </div>
          <div class="zoom-chanter-gotra">
            <span>Gotra: <strong>${student.gotra || 'Veda Gotra'}</strong></span>
          </div>
          <div class="zoom-card-counts">
            <div class="zoom-count-pill">
              <small>Completed</small>
              <strong style="color: var(--emerald-success);">${student.totalCount || 0}</strong>
            </div>
            <div class="zoom-count-pill">
              <small>Status</small>
              <strong style="color: ${hasSubmitted ? 'var(--emerald-success)' : 'var(--gold-light)'};">
                ${hasSubmitted ? '✓ Logged' : 'Pending'}
              </strong>
            </div>
          </div>
          <div style="display: flex; gap: 0.4rem; margin-top: 0.5rem;">
            <button class="btn-host-quick-add host-1click-single-btn" data-id="${student.id}" title="1-Click Credit +1 Chant" style="flex: 1; background: rgba(16, 185, 129, 0.2); border: 1px solid #10B981; color: #10B981; padding: 0.35rem 0.6rem; border-radius: var(--radius-sm); font-weight: 700; font-size: 0.75rem;">
              ⚡ +1 Log
            </button>
            <button class="btn-host-quick-add host-log-btn" data-id="${student.id}" title="Open Custom Mic/Chat Entry" style="flex: 1; font-size: 0.72rem;">
              ✏️ Mic/Chat
            </button>
          </div>
        </div>
      `;
    }).join('');

    if (submittedBadge) submittedBadge.textContent = `${submittedCount} Logged`;
    if (pendingBadge) pendingBadge.textContent = `${pendingCount} Pending`;

    // Attach checkbox changes
    grid.querySelectorAll('.chanter-batch-cbx').forEach(cbx => {
      cbx.addEventListener('change', (e) => {
        const id = cbx.getAttribute('data-id');
        if (cbx.checked) {
          this.selectedChanters.add(id);
        } else {
          this.selectedChanters.delete(id);
        }
        const card = cbx.closest('.zoom-chanter-card');
        if (card) card.classList.toggle('selected-for-batch', cbx.checked);
      });
    });

    // Attach individual 1-click +1 button
    grid.querySelectorAll('.host-1click-single-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const topicId = StorageService.getActiveGroupTopicId();
        StorageService.updateChanterProgressById(id, 1, topicId);
        StorageService.addRecitationLog({
          timestamp: new Date().toISOString(),
          sessionId: this.activeSessionId,
          studentId: id,
          scriptureId: topicId,
          count: 1,
          loggedBy: "Host 1-Click Single Log"
        });
        this.renderZoomParticipantBoard();
        window.showToast("⚡ +1 Chant Logged instantly!", "success");
      });
    });

    // Attach click events for host custom log modal
    grid.querySelectorAll('.host-log-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        this.openHostLogModal(id);
      });
    });
  },

  // Generate & Copy Zoom Chat Message with Live Configured URL
  copyZoomChatInvite() {
    const config = StorageService.getZoomConfig();
    const text = `🕉️ RAJA RAJESHWARI SAMPRADAYA PATHASHALA\nSAHASRA PARAYANA YAGNAM - LIVE ZOOM PARAYANA\n\n📹 Join Zoom Meeting:\n${config.url}\nMeeting ID: ${config.id}\nPasscode: ${config.passcode}\nTimings: ${config.schedule}\n\n🙏 Record today's chanting count (Anti-Duplicate):\n👉 http://localhost:8080\n\nThank you!`;
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        window.showToast("📋 Zoom invitation and link copied to clipboard!", "success");
      });
    } else {
      alert(text);
    }
  },

  // 1-Click Export Matching Exact Original 19-Column Format
  exportOriginal19ColumnExcel() {
    const roster = StorageService.getRoster();
    
    const headerLines = [
      'RR Individual Home Chanting Pledges & Counts,,,,,,,,,,,,,,,,,,',
      ',,,,PLEDGE GOAL = MINIMUM 1000 PER EACH SECTION,,,,,,,,,,,,,,',
      ',INDIVIDUAL COLLECTIVE TOTALS,,,PERSONAL SHLOKA GAYATRI JAPAM,,,Saturday 1 - Karthika Masam Stotras,,,Saturday 2 - Vishnu Sahasranamam,,,Sunday  1 - Devi Navaratri Stotras,,,Sunday  2 - Lalitha Sahasra Namam,,',
      ',DO NOT TOUCH THIS ROW,,,Pledged,Completed,Remaining,Pledged,Completed,Remaining,Pledged,Completed,Remaining,Pledged,Completed,Remaining,Pledged,Completed,Remaining'
    ];

    // Compute collective totals
    let gP = 0, gC = 0, kP = 0, kC = 0, vP = 0, vC = 0, dP = 0, dC = 0, lP = 0, lC = 0;
    roster.forEach(s => {
      const g = s.sections?.['gayatri-japam'] || {};
      const k = s.sections?.['karthika-masam'] || {};
      const v = s.sections?.['vishnu-sahasranamam'] || {};
      const d = s.sections?.['devi-navaratri'] || {};
      const l = s.sections?.['lalitha-sahasranamam'] || {};

      gP += (g.pledged || 0); gC += (g.completed || 0);
      kP += (k.pledged || 0); kC += (k.completed || 0);
      vP += (v.pledged || 0); vC += (v.completed || 0);
      dP += (d.pledged || 0); dC += (d.completed || 0);
      lP += (l.pledged || 0); lC += (l.completed || 0);
    });

    const summaryLine = `,DO NOT TOUCH THIS ROW,,,${gP},${gC},${gP - gC},${kP},${kC},${kP - kC},${vP},${vC},${vP - vC},${dP},${dC},${dP - dC},${lP},${lC},${lP - lC}`;
    
    const tableHeader = 'S.NO,CHANTER FULL NAME,WHATSAPP PHONE NUMBER,GOTRA FOR EVENT PURNAHUTI SANKALPAM,Gayatri Pledged,Gayatri Completed,Gayatri Remaining,Karthika Pledged,Karthika Completed,Karthika Remaining,Vishnu Pledged,Vishnu Completed,Vishnu Remaining,Devi Pledged,Devi Completed,Devi Remaining,Lalitha Pledged,Lalitha Completed,Lalitha Remaining';

    const rows = roster.map(s => {
      const g = s.sections?.['gayatri-japam'] || {};
      const k = s.sections?.['karthika-masam'] || {};
      const v = s.sections?.['vishnu-sahasranamam'] || {};
      const d = s.sections?.['devi-navaratri'] || {};
      const l = s.sections?.['lalitha-sahasranamam'] || {};

      const gRem = Math.max(0, (g.pledged || 0) - (g.completed || 0));
      const kRem = Math.max(0, (k.pledged || 0) - (k.completed || 0));
      const vRem = Math.max(0, (v.pledged || 0) - (v.completed || 0));
      const dRem = Math.max(0, (d.pledged || 0) - (d.completed || 0));
      const lRem = Math.max(0, (l.pledged || 0) - (l.completed || 0));

      return `${s.sno || ''},"${s.name}","${s.mobile}","${s.gotra || ''}",${g.pledged || ''},${g.completed || ''},${gRem},${k.pledged || ''},${k.completed || ''},${kRem},${v.pledged || ''},${v.completed || ''},${vRem},${d.pledged || ''},${d.completed || ''},${dRem},${l.pledged || ''},${l.completed || ''},${lRem}`;
    });

    const fullCsv = [...headerLines, summaryLine, ',,,,,,,,,,,,,,,,,,', tableHeader, ...rows].join('\n');
    const blob = new Blob([fullCsv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `RR_Sahasra_Parayana_Yagnam_Updated_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    window.showToast("🎉 Exported updated Excel spreadsheet matching original 19-column format!", "success");
  }
};
