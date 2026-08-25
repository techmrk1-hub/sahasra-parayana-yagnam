/**
 * group_signups.js - Lead Chanters Roster & Weekend Group Signups Engine
 * Raja Rajeshwari Sampradaya Pathashala | Sahasra Parayana Yagnam
 * 
 * Rules:
 * - Chanter 1: Reserved for TAs who lead the Parayana
 * - Chanter 2 & 3: Students who completed at least one full Track with Dark Green
 * - All other chanters: Join on MUTE and chant along
 */

import { StorageService } from './storage.js';

export const GroupSignupsService = {
  // Default Weekend Roster Schedule (Saturdays & Sundays 8:00 PM - 9:00 PM IST)
  getDefaultSchedule() {
    return [
      {
        id: "sat-session-1",
        day: "EVERY SATURDAY",
        time: "8:00 PM – 8:30 PM IST",
        title: "Saturday Session #1: TEN Shiva–Vishnu Stotras",
        targetPurnahuti: "Kārttika Pūrṇāhuti",
        topicId: "karthika-masam",
        desc: "10 Shiva-Vishnu Stotras divided amongst 3 chanters on UNMUTE. All others on Mute.",
        chanter1: { name: "Acharya / Lead TA", role: "TA (Lead)", isTa: true, status: "Assigned" },
        chanter2: { name: "Siva Pochimcherla", gotra: "Koundinyasa", trackStatus: "Dark Green", status: "Confirmed" },
        chanter3: { name: "M V Subbaramaiah", gotra: "Veda Gotra", trackStatus: "Dark Green", status: "Confirmed" }
      },
      {
        id: "sat-session-2",
        day: "EVERY SATURDAY",
        time: "8:30 PM – 9:00 PM IST",
        title: "Saturday Session #2: Viṣṇu Sahasranāma",
        targetPurnahuti: "Kārttika Pūrṇāhuti",
        topicId: "vishnu-sahasranamam",
        desc: "Viṣṇu Sahasranāma divided amongst 3 chanters on UNMUTE. All others on Mute.",
        chanter1: { name: "Senior TA", role: "TA (Lead)", isTa: true, status: "Assigned" },
        chanter2: { name: "Laxman Rao Kutchalakanti", gotra: "Veda Gotra", trackStatus: "Dark Green", status: "Confirmed" },
        chanter3: { name: "Sravanthi Adluri", gotra: "Veda Gotra", trackStatus: "Dark Green", status: "Confirmed" }
      },
      {
        id: "sun-session-1",
        day: "EVERY SUNDAY",
        time: "8:00 PM – 8:30 PM IST",
        title: "Sunday Session #1: NINE Devī Stotras",
        targetPurnahuti: "Navarātri Pūrṇāhuti",
        topicId: "devi-navaratri",
        desc: "9 Devi Stotras divided amongst 3 chanters on UNMUTE. All others on Mute.",
        chanter1: { name: "Devi TA Lead", role: "TA (Lead)", isTa: true, status: "Assigned" },
        chanter2: { name: "Usha K", gotra: "Veda Gotra", trackStatus: "Dark Green", status: "Confirmed" },
        chanter3: { name: "Open for Dark Green Student", gotra: "—", trackStatus: "Eligible Needed", status: "Open" }
      },
      {
        id: "sun-session-2",
        day: "EVERY SUNDAY",
        time: "8:30 PM – 9:00 PM IST",
        title: "Sunday Session #2: Lalitā Sahasranāma",
        targetPurnahuti: "Navarātri Pūrṇāhuti",
        topicId: "lalitha-sahasranamam",
        desc: "Lalitā Sahasranāma divided amongst 3 chanters on UNMUTE. All others on Mute.",
        chanter1: { name: "Senior TA", role: "TA (Lead)", isTa: true, status: "Assigned" },
        chanter2: { name: "Padmini P", gotra: "Veda Gotra", trackStatus: "Dark Green", status: "Confirmed" },
        chanter3: { name: "Open for Dark Green Student", gotra: "—", trackStatus: "Eligible Needed", status: "Open" }
      }
    ];
  },

  getSchedule() {
    try {
      const stored = localStorage.getItem('rr_weekend_group_signups');
      return stored ? JSON.parse(stored) : this.getDefaultSchedule();
    } catch (e) {
      return this.getDefaultSchedule();
    }
  },

  saveSchedule(schedule) {
    try {
      localStorage.setItem('rr_weekend_group_signups', JSON.stringify(schedule));
    } catch (e) {
      console.error("Failed to save weekend signups", e);
    }
  },

  // Claim Chanter 2 or Chanter 3 slot (with Dark Green verification rule)
  claimLeadChanterSlot(sessionId, chanterSlot, student) {
    if (!student) {
      window.showToast("Please sign in first to sign up as a Lead Chanter", "error");
      return false;
    }

    if (chanterSlot === 1) {
      window.showToast("⚠️ Chanter 1 is strictly reserved for Pathashala TAs.", "error");
      return false;
    }

    const confirmDarkGreen = confirm(
      `📌 PATHASHALA MANDATORY ELIGIBILITY RULE:\n\n` +
      `Chanter 2 and Chanter 3 are ONLY for students who have completed at least one full Track with DARK GREEN (Proficiency).\n\n` +
      `Chanter: ${student.name} (Gotra: ${student.gotra || 'Veda Gotra'})\n\n` +
      `Have you completed Track 1 with Dark Green?`
    );

    if (!confirmDarkGreen) {
      window.showToast("You can join on Mute and follow the Lead Chanters during the session! 🙏", "info");
      return false;
    }

    const schedule = this.getSchedule();
    const session = schedule.find(s => s.id === sessionId);
    if (!session) return false;

    if (chanterSlot === 2) {
      session.chanter2 = {
        id: student.id,
        name: student.name,
        gotra: student.gotra || 'Veda Gotra',
        mobile: student.mobile,
        trackStatus: "Dark Green",
        status: "Confirmed"
      };
    } else if (chanterSlot === 3) {
      session.chanter3 = {
        id: student.id,
        name: student.name,
        gotra: student.gotra || 'Veda Gotra',
        mobile: student.mobile,
        trackStatus: "Dark Green",
        status: "Confirmed"
      };
    }

    this.saveSchedule(schedule);
    this.renderGroupSignupsView();
    window.showToast(`🎉 Blessed! ${student.name} confirmed as Lead Chanter for ${session.title}!`, "success");
    return true;
  },

  renderGroupSignupsView() {
    const container = document.getElementById('groupSignupsGrid');
    if (!container) return;

    const schedule = this.getSchedule();
    const currentStudent = StorageService.getCurrentStudent();

    container.innerHTML = schedule.map(session => {
      const isSat = session.day.includes("SATURDAY");
      const icon = isSat ? "🔱" : "🌺";
      const purnahutiBadgeClass = isSat ? "badge-karthika" : "badge-navaratri";

      return `
        <div class="session-signup-card ${isSat ? 'card-shiva-vishnu' : 'card-devi'}">
          <div class="session-card-header">
            <div class="session-header-top">
              <span class="session-day-pill">${icon} ${session.day}</span>
              <span class="session-time-pill">⏰ ${session.time}</span>
            </div>
            <h3 class="session-title">${session.title}</h3>
            <div class="session-purnahuti-target">
              <span>Goal: <strong>1,000+ Chants</strong></span>
              <span class="${purnahutiBadgeClass}">Offered at ${session.targetPurnahuti}</span>
            </div>
            <p class="session-desc">${session.desc}</p>
          </div>

          <div class="lead-chanters-box">
            <h4 class="lead-chanters-title">🎙️ 3 Designated Lead Chanters (UNMUTE on Zoom)</h4>
            
            <div class="chanter-slot-grid">
              
              <!-- Chanter 1: Reserved for TA -->
              <div class="chanter-slot-card slot-ta">
                <div class="slot-badge ta-badge">🛡️ Chanter 1 (TA Lead)</div>
                <div class="chanter-slot-name">${session.chanter1.name}</div>
                <div class="chanter-slot-sub">Reserved for Pathashala TAs</div>
                <span class="slot-status-pill status-assigned">✓ Assigned</span>
              </div>

              <!-- Chanter 2: Dark Green Student -->
              <div class="chanter-slot-card slot-student ${session.chanter2.status === 'Open' ? 'slot-open' : 'slot-taken'}">
                <div class="slot-badge green-badge">🟢 Chanter 2 (Dark Green)</div>
                <div class="chanter-slot-name">${session.chanter2.name}</div>
                <div class="chanter-slot-sub">${session.chanter2.gotra ? 'Gotra: ' + session.chanter2.gotra : 'Completed Track with Dark Green'}</div>
                ${session.chanter2.status === 'Open' 
                  ? `<button class="btn-claim-slot" onclick="window.claimLeadChanter('${session.id}', 2)">+ Sign Up (Chanter 2)</button>`
                  : `<span class="slot-status-pill status-confirmed">✓ Confirmed</span>`
                }
              </div>

              <!-- Chanter 3: Dark Green Student -->
              <div class="chanter-slot-card slot-student ${session.chanter3.status === 'Open' ? 'slot-open' : 'slot-taken'}">
                <div class="slot-badge green-badge">🟢 Chanter 3 (Dark Green)</div>
                <div class="chanter-slot-name">${session.chanter3.name}</div>
                <div class="chanter-slot-sub">${session.chanter3.gotra ? 'Gotra: ' + session.chanter3.gotra : 'Completed Track with Dark Green'}</div>
                ${session.chanter3.status === 'Open' 
                  ? `<button class="btn-claim-slot" onclick="window.claimLeadChanter('${session.id}', 3)">+ Sign Up (Chanter 3)</button>`
                  : `<span class="slot-status-pill status-confirmed">✓ Confirmed</span>`
                }
              </div>

            </div>
          </div>

          <div class="session-footer-note">
            <span>👥 <strong>All Other Chanters:</strong> Join Zoom on <strong>MUTE</strong> and chant along with the 3 Lead Chanters to complete your individual pledge!</span>
          </div>
        </div>
      `;
    }).join('');
  }
};

window.claimLeadChanter = function(sessionId, slotNo) {
  const student = StorageService.getCurrentStudent();
  GroupSignupsService.claimLeadChanterSlot(sessionId, slotNo, student);
};
