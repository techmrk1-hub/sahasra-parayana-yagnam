/**
 * analytics.js - Cohort Maha-Yajna, Sectional Breakdown & Chanter Leaderboard
 * Tailored for RR Individual Home Chanting Pledges & Gotra Tracking
 * Vidya Parayana Student App
 */

import { StorageService, COLLECTIVE_SECTION_TOTALS } from './storage.js';
import { RosterService } from './roster.js';

export const AnalyticsService = {
  activeFilter: 'all',

  init() {
    this.bindEvents();
    this.renderAll();
  },

  bindEvents() {
    const pills = document.querySelectorAll('.filter-pills .pill-btn');
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.activeFilter = pill.getAttribute('data-filter') || 'all';
        this.renderLeaderboard();
      });
    });

    const syncBtn = document.getElementById('syncLeaderboardGoogleSheetBtn');
    if (syncBtn) {
      syncBtn.addEventListener('click', async () => {
        syncBtn.disabled = true;
        syncBtn.textContent = '⏳ Syncing...';
        try {
          const res = await RosterService.syncWithGoogleSheet(StorageService.getGoogleSheetUrl());
          this.renderAll();
          window.showToast(`🎉 Synced ${res.total} students (${res.added} new) from Google Sheet!`, "success");
        } catch (e) {
          window.showToast(`Sync Failed: ${e.message || e}`, "error");
        } finally {
          syncBtn.disabled = false;
          syncBtn.textContent = '🔄 Live Sync Google Sheet';
        }
      });
    }

    const exportBtn = document.getElementById('exportHistoryCsvBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.exportHistoryCsv());
    }

    // Auto-listen to global roster sync events
    window.addEventListener('rr-roster-synced', () => {
      this.renderAll();
    });
  },

  renderAll() {
    this.renderCohortMahaYajna();
    this.renderLeaderboard();
    this.renderSectionalCards();
    this.renderMetrics();
    this.renderWeeklyChart();
    this.renderHistoryLogs();
  },

  // 1. Collective Student Maha-Yajna Progress
  renderCohortMahaYajna() {
    const roster = StorageService.getRoster();
    
    // Aggregate totals across all 5 sections
    let totalPledged = 0;
    let totalCompleted = 0;

    roster.forEach(s => {
      if (s.sections) {
        Object.values(s.sections).forEach(sec => {
          totalPledged += (sec.pledged || 0);
          totalCompleted += (sec.completed || 0);
        });
      } else {
        totalCompleted += (s.totalCount || 0);
      }
    });

    // Fallback to baseline if empty
    if (totalPledged === 0) totalPledged = 40176;
    if (totalCompleted === 0) totalCompleted = 823;

    const countDisplay = document.getElementById('collectiveCountDisplay');
    const fillBar = document.getElementById('collectiveProgressFill');
    const studentsActive = document.getElementById('yajnaStudentsActiveCount');
    const etaText = document.getElementById('yajnaCompletionEta');
    const targetDigits = document.querySelector('.target-digits');

    const pct = Math.min(100, ((totalCompleted / totalPledged) * 100)).toFixed(1);

    if (countDisplay) countDisplay.textContent = totalCompleted.toLocaleString();
    if (targetDigits) targetDigits.textContent = `/ ${totalPledged.toLocaleString()} Pledged`;
    if (fillBar) fillBar.style.width = `${Math.max(2, pct)}%`;
    if (studentsActive) studentsActive.textContent = `👥 ${roster.length} Enrolled Chanters Participating`;
    if (etaText) etaText.textContent = `🎯 ${pct}% Completed (${Math.max(0, totalPledged - totalCompleted).toLocaleString()} Remaining)`;
  },

  // 2. Sectional Topic Breakdown Cards
  renderSectionalCards() {
    const container = document.getElementById('batchParticipationList');
    if (!container) return;

    const roster = StorageService.getRoster();
    const secTotals = {
      "gayatri-japam": { title: "Personal Shloka Gayatri Japam", pledged: 0, completed: 0, tag: "Daily Home Sadhana", purnahuti: "Daily" },
      "karthika-masam": { title: "Saturday 1 (8:00–8:30 PM): TEN Shiva–Vishnu Stotras", pledged: 0, completed: 0, tag: "Sat 8:00 PM", purnahuti: "Kārttika Pūrṇāhuti" },
      "vishnu-sahasranamam": { title: "Saturday 2 (8:30–9:00 PM): Viṣṇu Sahasranāma", pledged: 0, completed: 0, tag: "Sat 8:30 PM", purnahuti: "Kārttika Pūrṇāhuti" },
      "devi-navaratri": { title: "Sunday 1 (8:00–8:30 PM): NINE Devī Stotras", pledged: 0, completed: 0, tag: "Sun 8:00 PM", purnahuti: "Navarātri Pūrṇāhuti" },
      "lalitha-sahasranamam": { title: "Sunday 2 (8:30–9:00 PM): Lalitā Sahasranāma", pledged: 0, completed: 0, tag: "Sun 8:30 PM", purnahuti: "Navarātri Pūrṇāhuti" }
    };

    roster.forEach(s => {
      if (s.sections) {
        Object.keys(secTotals).forEach(k => {
          if (s.sections[k]) {
            secTotals[k].pledged += (s.sections[k].pledged || 0);
            secTotals[k].completed += (s.sections[k].completed || 0);
          }
        });
      }
    });

    container.innerHTML = Object.keys(secTotals).map(k => {
      const sec = secTotals[k];
      const rem = Math.max(0, sec.pledged - sec.completed);
      const pct = sec.pledged > 0 ? Math.round((sec.completed / sec.pledged) * 100) : 0;

      return `
        <div class="sectional-summary-row" style="padding: 0.65rem 0; border-bottom: 1px solid var(--border-subtle);">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.3rem;">
            <div>
              <span class="badge-subtle" style="font-size: 0.7rem; color: var(--gold-light);">${sec.tag}</span>
              <strong style="font-size: 0.85rem; display: block; margin-top: 0.2rem;">${sec.title}</strong>
            </div>
            <div style="text-align: right; font-size: 0.78rem;">
              <span style="color: var(--emerald-success); font-weight: 700;">${sec.completed.toLocaleString()}</span>
              <span style="color: var(--text-muted);"> / ${sec.pledged.toLocaleString()}</span>
            </div>
          </div>
          <div class="progress-track" style="height: 6px;">
            <div class="progress-fill" style="width: ${Math.max(1, pct)}%;"></div>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.7rem; color: var(--text-muted); margin-top: 0.25rem;">
            <span>Remaining: ${rem.toLocaleString()}</span>
            <span>${pct}% Done</span>
          </div>
        </div>
      `;
    }).join('');
  },

  // 3. Student Leaderboard with Gotra and Individual Section Progress
  renderLeaderboard() {
    const tbody = document.getElementById('leaderboardTableBody');
    const theadRow = document.querySelector('.leaderboard-table thead tr');
    if (!tbody) return;

    const roster = StorageService.getRoster();
    const currentStudent = StorageService.getCurrentStudent();

    if (this.activeFilter === 'gotra') {
      if (theadRow) {
        theadRow.innerHTML = `
          <th>Rank</th>
          <th>Gotram (Purnahuti Sankalpa)</th>
          <th>Chanters Count</th>
          <th>Completed Offerings</th>
          <th>Total Pledged</th>
          <th>Remaining</th>
        `;
      }

      // Group by Gotra
      const gotraMap = {};
      roster.forEach(s => {
        const gName = (s.gotra && s.gotra.trim().length > 0) ? s.gotra.trim() : 'Veda Gotra';
        if (!gotraMap[gName]) {
          gotraMap[gName] = {
            gotra: gName,
            members: [],
            totalCompleted: 0,
            totalPledged: 0
          };
        }
        gotraMap[gName].members.push(s);
        gotraMap[gName].totalCompleted += (s.totalCount || 0);

        if (s.sections) {
          Object.values(s.sections).forEach(sec => {
            gotraMap[gName].totalPledged += (sec.pledged || 0);
          });
        }
      });

      const gotraList = Object.values(gotraMap).sort((a, b) => b.totalCompleted - a.totalCompleted);

      const dMap = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
      const toDev = (num) => String(num).replace(/\d/g, d => dMap[parseInt(d, 10)]);

      tbody.innerHTML = gotraList.map((g, index) => {
        const rank = index + 1;
        let rankBadge = `<span class="rank-badge rank-${rank}">${rank}</span>`;
        if (rank === 1) rankBadge = `<span class="rank-badge rank-1" title="प्रथम स्थानम्">🥇 १</span>`;
        else if (rank === 2) rankBadge = `<span class="rank-badge rank-2" title="द्वितीय स्थानम्">🥈 २</span>`;
        else if (rank === 3) rankBadge = `<span class="rank-badge rank-3" title="तृतीय स्थानम्">🥉 ३</span>`;
        else rankBadge = `<span class="rank-badge font-devanagari">${toDev(rank)}</span>`;

        const totalRemaining = Math.max(0, g.totalPledged - g.totalCompleted);
        const memberNames = g.members.map(m => m.name).slice(0, 3).join(', ') + (g.members.length > 3 ? ` +${g.members.length - 3} more` : '');

        return `
          <tr>
            <td>${rankBadge}</td>
            <td>
              <strong style="color: var(--gold-light); font-size: 0.95rem; font-family: var(--font-serif);">${g.gotra}</strong>
              <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 0.1rem;">
                Chanters: ${memberNames}
              </div>
            </td>
            <td><span class="badge-subtle font-mono">${g.members.length} Chanters</span></td>
            <td><strong class="font-mono" style="color: var(--emerald-success);">${g.totalCompleted.toLocaleString()}</strong></td>
            <td><span class="font-mono text-muted">${g.totalPledged.toLocaleString()}</span></td>
            <td><span class="font-mono" style="color: var(--gold-primary); font-weight: 700;">${totalRemaining.toLocaleString()}</span></td>
          </tr>
        `;
      }).join('');
      return;
    }

    // Default: Individual Chanters Leaderboard
    if (theadRow) {
      theadRow.innerHTML = `
        <th>Rank</th>
        <th>Chanter & Gotra</th>
        <th>S.No</th>
        <th>Completed</th>
        <th>Pledged</th>
        <th>Remaining</th>
      `;
    }

    const sorted = [...roster].sort((a, b) => {
      const totalA = a.totalCount || 0;
      const totalB = b.totalCount || 0;
      return totalB - totalA;
    });

    const dMap = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
    const toDev = (num) => String(num).replace(/\d/g, d => dMap[parseInt(d, 10)]);

    tbody.innerHTML = sorted.map((student, index) => {
      const isCurrent = currentStudent && (student.id === currentStudent.id || student.mobile === currentStudent.mobile);
      const rank = index + 1;
      let rankBadge = `<span class="rank-badge rank-${rank}">${rank}</span>`;
      if (rank === 1) rankBadge = `<span class="rank-badge rank-1" title="प्रथम स्थानम्">🥇 १</span>`;
      else if (rank === 2) rankBadge = `<span class="rank-badge rank-2" title="द्वितीय स्थानम्">🥈 २</span>`;
      else if (rank === 3) rankBadge = `<span class="rank-badge rank-3" title="तृतीय स्थानम्">🥉 ३</span>`;
      else rankBadge = `<span class="rank-badge font-devanagari">${toDev(rank)}</span>`;

      // Calculate sum of pledges
      let totalPledged = 0;
      let totalCompleted = student.totalCount || 0;
      if (student.sections) {
        Object.values(student.sections).forEach(sec => {
          totalPledged += (sec.pledged || 0);
        });
      }
      const totalRemaining = Math.max(0, totalPledged - totalCompleted);

      return `
        <tr class="${isCurrent ? 'current-user-row' : ''}">
          <td>${rankBadge}</td>
          <td>
            <strong>${student.name}</strong> ${isCurrent ? ' <small style="color: var(--gold-light);">(You)</small>' : ''}
            <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 0.1rem;">
              Gotra: <span style="color: var(--gold-light);">${student.gotra || 'Veda Gotra'}</span>
            </div>
          </td>
          <td><span class="badge-subtle font-mono">${student.rollNo || student.sno}</span></td>
          <td><strong class="font-mono" style="color: var(--emerald-success);">${totalCompleted.toLocaleString()}</strong></td>
          <td><span class="font-mono text-muted">${totalPledged.toLocaleString()}</span></td>
          <td><span class="font-mono" style="color: var(--gold-primary); font-weight: 700;">${totalRemaining.toLocaleString()}</span></td>
        </tr>
      `;
    }).join('');
  },

  // 4. Student Personal Metrics
  renderMetrics() {
    const student = StorageService.getCurrentStudent();
    if (!student) return;

    const streakElem = document.getElementById('streakDaysCount');
    const malasElem = document.getElementById('totalLifetimeMalas');
    const chantsElem = document.getElementById('totalLifetimeChants');
    const timeElem = document.getElementById('totalChantingTime');

    let totalPledged = 0;
    let totalCompleted = student.totalCount || 0;
    if (student.sections) {
      Object.values(student.sections).forEach(sec => totalPledged += (sec.pledged || 0));
    }

    const totalMalas = Math.floor(totalCompleted / 108);
    const totalMinutes = Math.round((totalCompleted * 2.5) / 60);
    const hours = (totalMinutes / 60).toFixed(1);

    if (streakElem) streakElem.textContent = student.streak || 7;
    if (malasElem) malasElem.textContent = totalMalas;
    if (chantsElem) chantsElem.textContent = totalCompleted.toLocaleString();
    if (timeElem) timeElem.textContent = `${hours} hrs`;
  },

  // 5. 7-Day Bar Chart
  renderWeeklyChart() {
    const container = document.getElementById('weeklyBarChart');
    if (!container) return;

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const student = StorageService.getCurrentStudent();
    const todayChants = student ? (student.todayCount || 25) : 25;

    const mockValues = [
      Math.round(todayChants * 0.6),
      Math.round(todayChants * 1.1),
      Math.round(todayChants * 0.8),
      Math.round(todayChants * 1.3),
      Math.round(todayChants * 0.7),
      Math.round(todayChants * 1.5),
      todayChants
    ];

    const maxVal = Math.max(...mockValues, 50);

    container.innerHTML = days.map((day, idx) => {
      const val = mockValues[idx];
      const heightPct = Math.max(8, Math.round((val / maxVal) * 100));
      const isToday = idx === 6;

      return `
        <div class="chart-bar-col">
          <span class="bar-val">${val}</span>
          <div class="bar-fill" style="height: ${heightPct}%; ${isToday ? 'background: var(--saffron-gradient);' : ''}"></div>
          <span class="bar-day" style="${isToday ? 'color: var(--gold-light); font-weight: 700;' : ''}">${day}</span>
        </div>
      `;
    }).join('');
  },

  // 6. Recitation Logs
  renderHistoryLogs() {
    const list = document.getElementById('historyLogList');
    if (!list) return;

    const logs = StorageService.getLogs();
    if (logs.length === 0) {
      list.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 1.5rem; font-size: 0.82rem;">
          No recitation logs recorded yet. Start chanting in the Japa counter!
        </div>
      `;
      return;
    }

    list.innerHTML = logs.slice(0, 15).map(log => {
      const date = new Date(log.timestamp);
      const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const dateStr = date.toLocaleDateString([], { month: 'short', day: 'numeric' });

      return `
        <div class="history-row">
          <div>
            <strong style="color: var(--gold-light);">+${log.count} Chants</strong>
            <small style="color: var(--text-muted); margin-left: 0.5rem;">${log.scriptureId}</small>
          </div>
          <div style="font-size: 0.74rem; color: var(--text-muted);">
            ${dateStr} • ${timeStr}
          </div>
        </div>
      `;
    }).join('');
  },

  exportHistoryCsv() {
    const roster = StorageService.getRoster();
    const header = "SNo,Name,WhatsApp,Gotra,GayatriPledged,GayatriCompleted,KarthikaPledged,KarthikaCompleted,VishnuPledged,VishnuCompleted,DeviPledged,DeviCompleted,LalithaPledged,LalithaCompleted,TotalCompleted\n";
    
    const rows = roster.map(s => {
      const g = s.sections?.['gayatri-japam'] || {};
      const k = s.sections?.['karthika-masam'] || {};
      const v = s.sections?.['vishnu-sahasranamam'] || {};
      const d = s.sections?.['devi-navaratri'] || {};
      const l = s.sections?.['lalitha-sahasranamam'] || {};

      return `"${s.sno || ''}","${s.name}","${s.mobile}","${s.gotra || ''}",${g.pledged||0},${g.completed||0},${k.pledged||0},${k.completed||0},${v.pledged||0},${v.completed||0},${d.pledged||0},${d.completed||0},${l.pledged||0},${l.completed||0},${s.totalCount||0}`;
    });

    const csvContent = header + rows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `RR_Home_Chanting_Pledges_Progress_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    window.showToast("All Chanters Pledges & Counts exported as CSV!", "success");
  }
};
