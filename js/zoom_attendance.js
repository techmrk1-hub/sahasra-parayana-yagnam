/**
 * zoom_attendance.js - Automatic Zoom Attendance Report Parser & Auto-Creditor
 * Raja Rajeshwari Sampradaya Pathashala | Sahasra Parayana Yagnam
 */

import { StorageService } from './storage.js';
import { ZoomSessionService } from './zoom_session.js';

export const ZoomAttendanceService = {
  // Parse Zoom's exported Meeting Report CSV
  parseZoomAttendanceCsv(csvText) {
    if (!csvText || typeof csvText !== 'string') return [];

    const lines = csvText.trim().split(/\r\n|\n|\r/).filter(l => l.trim().length > 0);
    if (lines.length < 2) return [];

    // Find header line (Name (Original Name), User Email, Join Time, Leave Time, Duration (Minutes), Guest)
    let headerIdx = 0;
    for (let i = 0; i < Math.min(10, lines.length); i++) {
      const lower = lines[i].toLowerCase();
      if (lower.includes('name') && (lower.includes('duration') || lower.includes('email') || lower.includes('join'))) {
        headerIdx = i;
        break;
      }
    }

    const parseRow = (row) => {
      const result = [];
      let insideQuotes = false;
      let entry = '';
      for (let i = 0; i < row.length; i++) {
        const char = row[i];
        if (char === '"' || char === "'") {
          insideQuotes = !insideQuotes;
        } else if (char === ',' && !insideQuotes) {
          result.push(entry.trim().replace(/^["']|["']$/g, ''));
          entry = '';
        } else {
          entry += char;
        }
      }
      result.push(entry.trim().replace(/^["']|["']$/g, ''));
      return result;
    };

    const headers = parseRow(lines[headerIdx]).map(h => h.toLowerCase().trim());
    const nameColIdx = headers.findIndex(h => h.includes('name'));
    const emailColIdx = headers.findIndex(h => h.includes('email'));
    const durationColIdx = headers.findIndex(h => h.includes('duration'));

    const roster = StorageService.getRoster();
    const matchedChanters = [];
    const unmatchedNames = [];

    const cleanStr = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

    for (let i = headerIdx + 1; i < lines.length; i++) {
      const cols = parseRow(lines[i]);
      if (cols.length < 2) continue;

      const rawName = nameColIdx !== -1 ? cols[nameIdx || 0] : cols[0];
      const rawEmail = emailColIdx !== -1 ? cols[emailColIdx] : '';
      const duration = durationColIdx !== -1 ? parseInt(cols[durationColIdx], 10) || 0 : 0;

      if (!rawName || rawName.trim() === '') continue;

      // Match against the 53 Pathashala Chanters
      const cleanedZoomName = cleanStr(rawName);
      const cleanedZoomEmail = rawEmail.toLowerCase().trim();

      const matched = roster.find(student => {
        const stuNameClean = cleanStr(student.name);
        const stuEmailClean = (student.gmail || '').toLowerCase().trim();
        const stuPhone = (student.mobile || '').replace(/\D/g, '');

        // Exact or partial name match
        if (stuNameClean && (cleanedZoomName.includes(stuNameClean) || stuNameClean.includes(cleanedZoomName))) {
          return true;
        }
        // First name + Last name match
        const nameParts = student.name.toLowerCase().split(/\s+/);
        if (nameParts.length >= 2 && cleanedZoomName.includes(nameParts[0]) && cleanedZoomName.includes(nameParts[1])) {
          return true;
        }
        // Email match
        if (cleanedZoomEmail && stuEmailClean && (cleanedZoomEmail === stuEmailClean)) {
          return true;
        }
        return false;
      });

      if (matched) {
        if (!matchedChanters.some(m => m.id === matched.id)) {
          matchedChanters.push({
            ...matched,
            zoomDisplayName: rawName,
            durationMinutes: duration
          });
        }
      } else {
        unmatchedNames.push(rawName);
      }
    }

    return {
      matchedChanters,
      unmatchedNames
    };
  },

  // Auto-Credit +1 Parayana / +108 to all matched Zoom Attendees
  autoCreditZoomAttendees(attendees, topicId, countPerAttendee = 1) {
    if (!attendees || attendees.length === 0) {
      window.showToast("No attendees selected for credit", "error");
      return 0;
    }

    let creditedCount = 0;
    attendees.forEach(chanter => {
      ZoomSessionService.submitSessionChants(chanter.id, topicId, countPerAttendee, true);
      creditedCount++;
    });

    window.showToast(`🎉 Automatically credited +${countPerAttendee} to ${creditedCount} Zoom attendees!`, "success");
    return creditedCount;
  }
};
