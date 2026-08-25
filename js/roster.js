/**
 * roster.js - Excel/CSV Student Roster Import & Authorization Engine
 * Vidya Parayana Student App
 */

import { StorageService } from './storage.js';

export const RosterService = {
  parseCsv(text) {
    if (!text || typeof text !== 'string') return [];
    
    // Robust RFC-4180 CSV character parser that respects multi-line quoted strings
    const rows = [];
    let currentRow = [];
    let currentField = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const nextChar = text[i + 1];

      if (char === '"') {
        if (inQuotes && nextChar === '"') {
          currentField += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        currentRow.push(currentField.trim());
        currentField = '';
      } else if ((char === '\r' || char === '\n') && !inQuotes) {
        if (char === '\r' && nextChar === '\n') i++;
        currentRow.push(currentField.trim());
        if (currentRow.some(f => f.length > 0)) {
          rows.push(currentRow);
        }
        currentRow = [];
        currentField = '';
      } else {
        currentField += char;
      }
    }

    if (currentField.length > 0 || currentRow.length > 0) {
      currentRow.push(currentField.trim());
      if (currentRow.some(f => f.length > 0)) {
        rows.push(currentRow);
      }
    }

    const parseIntVal = (v) => {
      if (!v) return 0;
      try { 
        const cleaned = String(v).replace(/,/g, '').trim();
        const parsed = parseInt(cleaned, 10);
        return isNaN(parsed) ? 0 : parsed;
      } catch(e) { return 0; }
    };

    const students = [];

    for (let i = 0; i < rows.length; i++) {
      const cols = rows[i];
      if (cols.length < 3) continue;

      const rawSno = cols[0] || '';
      const name = cols[1] || '';
      let phone = (cols[2] || '').replace(/\D/g, '');
      const gotra = (cols[3] || '').trim();

      // Skip non-student rows
      if (!name || name.trim() === '' || name.includes('CHANTER') || name.includes('Name') || name.includes('DO NOT TOUCH') || name.includes('TOTALS') || name.includes('PLEDGE GOAL')) {
        continue;
      }

      const snoNum = parseInt(rawSno, 10);
      if (isNaN(snoNum)) continue;

      const sno = snoNum;
      const rollNo = `RR-STU-${String(sno).padStart(3, '0')}`;
      const emailName = name.toLowerCase().replace(/[^a-z0-9]/g, '.');

      const gayatri_p = parseIntVal(cols[4]);
      const gayatri_c = parseIntVal(cols[5]);
      const karthika_p = parseIntVal(cols[7]);
      const karthika_c = parseIntVal(cols[8]);
      const vishnu_p = parseIntVal(cols[10]);
      const vishnu_c = parseIntVal(cols[11]);
      const devi_p = parseIntVal(cols[13]);
      const devi_c = parseIntVal(cols[14]);
      const lalitha_p = parseIntVal(cols[16]);
      const lalitha_c = parseIntVal(cols[17]);

      const total_c = gayatri_c + karthika_c + vishnu_c + devi_c + lalitha_c;

      students.push({
        id: `rr-stu-${sno}`,
        sno: sno,
        rollNo: rollNo,
        name: name.trim(),
        mobile: phone || `98000000${String(sno).padStart(2, '0')}`,
        gmail: `${emailName}@gmail.com`,
        gotra: gotra || 'Veda Gotra',
        batch: "RR Chanting Purnahuti 2026",
        institution: "RR Parayana Maha Yajna",
        todayCount: total_c,
        totalCount: total_c,
        totalMalas: Math.floor(total_c / 108),
        streak: total_c > 0 ? 7 : 1,
        sankalpa: `Gotra: ${gotra || 'Veda Gotra'} | Purnahuti Sankalpam`,
        sections: {
          "gayatri-japam": { pledged: gayatri_p, completed: gayatri_c, remaining: Math.max(0, gayatri_p - gayatri_c) },
          "karthika-masam": { pledged: karthika_p, completed: karthika_c, remaining: Math.max(0, karthika_p - karthika_c) },
          "vishnu-sahasranamam": { pledged: vishnu_p, completed: vishnu_c, remaining: Math.max(0, vishnu_p - vishnu_c) },
          "devi-navaratri": { pledged: devi_p, completed: devi_c, remaining: Math.max(0, devi_p - devi_c) },
          "lalitha-sahasranamam": { pledged: lalitha_p, completed: lalitha_c, remaining: Math.max(0, lalitha_p - lalitha_c) }
        }
      });
    }

    return students;
  },

  downloadSampleCsv() {
    const roster = StorageService.getRoster();
    const header = 'S.NO,Chanter Name,WhatsApp Phone Number,Gotra for Event Purnahuti Sankalpam,Gayatri Pledged,Gayatri Completed,Karthika Pledged,Karthika Completed,Vishnu Pledged,Vishnu Completed,Devi Pledged,Devi Completed,Lalitha Pledged,Lalitha Completed\n';
    
    const rows = roster.map(s => {
      const g = s.sections?.['gayatri-japam'] || {};
      const k = s.sections?.['karthika-masam'] || {};
      const v = s.sections?.['vishnu-sahasranamam'] || {};
      const d = s.sections?.['devi-navaratri'] || {};
      const l = s.sections?.['lalitha-sahasranamam'] || {};

      return `${s.sno || ''},"${s.name}","${s.mobile}","${s.gotra || ''}",${g.pledged||0},${g.completed||0},${k.pledged||0},${k.completed||0},${v.pledged||0},${v.completed||0},${d.pledged||0},${d.completed||0},${l.pledged||0},${l.completed||0}`;
    });

    const csvContent = header + rows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'RR_Individual_Home_Chanting_Pledges_Roster.csv';
    link.click();
    URL.revokeObjectURL(link.href);
  },

  renderRosterTable(searchTerm = '') {
    const tbody = document.getElementById('rosterTableBody');
    const countBadge = document.getElementById('rosterCountBadge');
    if (!tbody) return;

    let roster = StorageService.getRoster();
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      roster = roster.filter(s => 
        (s.name && s.name.toLowerCase().includes(term)) ||
        (s.rollNo && s.rollNo.toLowerCase().includes(term)) ||
        (s.mobile && s.mobile.includes(term)) ||
        (s.gotra && s.gotra.toLowerCase().includes(term))
      );
    }

    if (countBadge) countBadge.textContent = roster.length;

    if (roster.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 2rem; color: var(--text-muted);">
            No matching chanters found in the roster.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = roster.map(student => `
      <tr>
        <td><strong class="font-mono" style="color: var(--gold-light);">${student.rollNo || '-'}</strong></td>
        <td>
          <strong>${student.name}</strong>
          <div style="font-size: 0.72rem; color: var(--gold-primary);">Gotra: ${student.gotra || '-'}</div>
        </td>
        <td class="font-mono">${student.mobile || '-'}</td>
        <td style="font-size: 0.75rem; color: var(--text-muted);">${student.gmail || '-'}</td>
        <td>
          <span style="color: var(--emerald-success); font-weight: 700;">${student.totalCount || 0}</span>
          <small style="color: var(--text-muted);"> chants</small>
        </td>
        <td><small>${student.institution || 'RR Parayana'}</small></td>
        <td>
          <button class="btn-link quick-login-stu-btn" data-stu-id="${student.id}" style="font-size: 0.75rem;">
            Login as Chanter
          </button>
        </td>
      </tr>
    `).join('');
  },

  renderQuickLoginChips(onSelectStudent) {
    const container = document.getElementById('demoStudentChips');
    if (!container) return;

    // Pick iconic chanters from the sheet
    const roster = StorageService.getRoster();
    const featured = roster.filter(s => [1, 3, 4, 8, 10, 20].includes(s.sno) || roster.indexOf(s) < 6);

    container.innerHTML = featured.map(s => `
      <button type="button" class="student-chip-btn" data-mobile="${s.mobile}" data-gmail="${s.gmail}" title="Login as ${s.name} (${s.gotra})">
        <span>👤 ${s.name}</span>
        <small style="color: var(--gold-primary); font-family: var(--font-mono);">${s.gotra}</small>
      </button>
    `).join('');

    container.querySelectorAll('.student-chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const mobile = btn.getAttribute('data-mobile');
        const gmail = btn.getAttribute('data-gmail');
        if (onSelectStudent) {
          onSelectStudent({ mobile, gmail });
        }
      });
    });
  },

  // Google Sheets Live Sync
  async syncWithGoogleSheet(rawUrl) {
    const defaultSheetUrl = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQsd8mmwU1nMWPpcyXVKJetrumUCErky72x9QivMcwvNba2Xpuakr8EJ2BAoJOcpNMDKZKLdVPrtx0R/pub?output=csv";
    let url = (rawUrl && rawUrl.trim().length > 0) ? rawUrl.trim() : defaultSheetUrl;

    // Clean any previously corrupted /d/e/export URLs
    if (url.includes('/spreadsheets/d/e/export') || url.includes('/d/e/export')) {
      url = defaultSheetUrl;
    }

    // Auto-convert standard Google Sheet URLs safely without mangling /d/e/ published links
    if (url.includes('/d/e/') && (url.includes('/pubhtml') || url.endsWith('/pub'))) {
      url = url.replace(/\/pubhtml.*$/, '/pub?output=csv').replace(/\/pub$/, '/pub?output=csv');
    } else if (url.includes('/spreadsheets/d/') && !url.includes('/spreadsheets/d/e/') && (url.includes('/edit') || !url.includes('output=csv'))) {
      const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
      if (match && match[1]) {
        url = `https://docs.google.com/spreadsheets/d/${match[1]}/export?format=csv`;
      }
    }

    try {
      let csvText = '';
      
      // Try direct fetch first
      try {
        const response = await fetch(url, { cache: 'no-cache' });
        if (response.ok) {
          csvText = await response.text();
        } else {
          throw new Error(`Status ${response.status}`);
        }
      } catch (directErr) {
        // Fallback: try local server proxy if direct fetch is blocked by CORS
        const proxyUrl = `/api/sync-sheet?url=${encodeURIComponent(url)}`;
        const proxyRes = await fetch(proxyUrl, { cache: 'no-cache' });
        if (proxyRes.ok) {
          csvText = await proxyRes.text();
        } else {
          throw new Error(`Google Sheets fetch failed (${directErr.message || '404'}). Make sure sheet is published to web.`);
        }
      }

      if (!csvText || csvText.trim().length === 0) {
        throw new Error("Received empty CSV from Google Sheet.");
      }

      const parsedStudents = this.parseCsv(csvText);

      if (!parsedStudents || parsedStudents.length === 0) {
        throw new Error("No student records found in Google Sheet. Please check sheet columns.");
      }

      // Merge with existing roster
      const currentRoster = StorageService.getRoster();
      let newCount = 0;
      let updatedCount = 0;

      parsedStudents.forEach(stu => {
        const idx = currentRoster.findIndex(s => s.mobile === stu.mobile || (s.name && s.name.toLowerCase() === stu.name.toLowerCase()));
        if (idx !== -1) {
          currentRoster[idx].todayCount = stu.todayCount;
          currentRoster[idx].totalCount = stu.totalCount;
          currentRoster[idx].totalMalas = stu.totalMalas;
          currentRoster[idx].gotra = stu.gotra || currentRoster[idx].gotra;
          currentRoster[idx].sections = stu.sections || currentRoster[idx].sections;
          updatedCount++;
        } else {
          currentRoster.push(stu);
          newCount++;
        }
      });

      StorageService.saveRoster(currentRoster);
      StorageService.saveGoogleSheetUrl(url);

      // Sync active session if logged in
      const currentStudent = StorageService.getCurrentStudent();
      if (currentStudent) {
        const fresh = currentRoster.find(s => s.mobile === currentStudent.mobile || s.id === currentStudent.id);
        if (fresh) StorageService.setCurrentStudent(fresh);
      }

      this.renderRosterTable();

      // Dispatch global sync event
      window.dispatchEvent(new CustomEvent('rr-roster-synced', { detail: { total: currentRoster.length, added: newCount, updated: updatedCount } }));

      return {
        success: true,
        total: currentRoster.length,
        added: newCount,
        updated: updatedCount
      };
    } catch (err) {
      console.error("Google Sheets sync error:", err);
      throw err;
    }
  }
};
