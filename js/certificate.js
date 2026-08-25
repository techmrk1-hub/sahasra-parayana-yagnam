/**
 * certificate.js - Raja Rajeshwari Sampradaya Pathashala
 * Sahasra Parayana Yagnam Purnahuti Sankalpam Prashamsa Patram
 */

import { StorageService } from './storage.js';
import { ScriptureService } from './scriptures.js';

export const CertificateService = {
  init() {
    this.bindEvents();
    this.renderCertificateData();
  },

  bindEvents() {
    const printBtn = document.getElementById('printCertificateBtn');
    const downloadPngBtn = document.getElementById('downloadCertificatePngBtn');

    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    if (downloadPngBtn) {
      downloadPngBtn.addEventListener('click', () => this.generateAndDownloadCanvasPng());
    }
  },

  renderCertificateData() {
    const student = StorageService.getCurrentStudent();
    const activeScriptureId = StorageService.getActiveScriptureId();
    const scripture = ScriptureService.getScriptureById(activeScriptureId);

    const nameElem = document.getElementById('certStudentName');
    const rollElem = document.getElementById('certStudentRoll');
    const instElem = document.getElementById('certStudentInstitution');
    const batchElem = document.getElementById('certStudentBatch');
    const scTitleElem = document.getElementById('certScriptureName');
    const countsElem = document.getElementById('certTotalCounts');
    const malasElem = document.getElementById('certTotalMalas');
    const dateElem = document.getElementById('certIssuedDate');

    if (student) {
      if (nameElem) nameElem.textContent = student.name;
      if (rollElem) rollElem.textContent = student.rollNo || 'RR-STU-001';
      if (instElem) instElem.textContent = `Gotra: ${student.gotra || 'Veda Gotra'}`;
      if (batchElem) batchElem.textContent = 'Sahasra Parayana Yagnam 2026';
      
      const totalCount = student.totalCount || 108;
      const totalMalas = Math.floor(totalCount / 108);

      if (countsElem) countsElem.textContent = `${totalCount.toLocaleString()} Total Shlokas / Japam Completed`;
      if (malasElem) malasElem.textContent = `${totalMalas} Full Malas (108s)`;
    }

    if (scripture && scTitleElem) {
      scTitleElem.textContent = `Personal Shloka Gayatri, Karthika, Vishnu & Lalitha Sahasranama`;
    }

    if (dateElem) {
      const today = new Date();
      dateElem.textContent = `Issued on ${today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`;
    }
  },

  generateAndDownloadCanvasPng() {
    const student = StorageService.getCurrentStudent();
    const activeScriptureId = StorageService.getActiveScriptureId();
    const scripture = ScriptureService.getScriptureById(activeScriptureId);

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 920;
    const ctx = canvas.getContext('2d');

    const logoImg = new Image();
    logoImg.src = 'logo.png';

    const renderCanvasContent = () => {
      // Background Sandalwood Cream
      ctx.fillStyle = '#FFFDF7';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Outer Decorative Gold Borders
      ctx.strokeStyle = '#B8860B';
      ctx.lineWidth = 12;
      ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 2;
      ctx.strokeRect(45, 45, canvas.width - 90, canvas.height - 90);

      // Inner Cream Box
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(55, 55, canvas.width - 110, canvas.height - 110);

      // Draw Logo or Om
      if (logoImg.complete && logoImg.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(canvas.width / 2, 110, 38, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(logoImg, canvas.width / 2 - 38, 72, 76, 76);
        ctx.restore();

        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(canvas.width / 2, 110, 38, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.font = 'bold 44px serif';
        ctx.fillStyle = '#B8860B';
        ctx.textAlign = 'center';
        ctx.fillText('ॐ', canvas.width / 2, 110);
      }

      // Title
      ctx.font = 'bold 26px "Cinzel", Georgia, serif';
      ctx.fillStyle = '#8C5B0A';
      ctx.textAlign = 'center';
      ctx.fillText('RAJA RAJESHWARI SAMPRADAYA PATHASHALA', canvas.width / 2, 175);

      ctx.font = '20px serif';
      ctx.fillStyle = '#B8860B';
      ctx.fillText('श्री राजराजेश्वरी सम्प्रदाय पाठशाला • सहस्र पारायण यज्ञम्', canvas.width / 2, 205);

      ctx.font = '13px sans-serif';
      ctx.fillStyle = '#78716C';
      ctx.fillText('CERTIFICATE OF SACRED SCRIPTURE PLEDGE COMPLETION', canvas.width / 2, 230);

      // Proclamation
      ctx.font = '16px sans-serif';
      ctx.fillStyle = '#57534E';
      ctx.fillText('This is proudly presented in blessed recognition of Chanter', canvas.width / 2, 275);

      // Chanter Name
      ctx.font = 'bold 38px "Cinzel", Georgia, serif';
      ctx.fillStyle = '#1C1917';
      ctx.fillText(student ? student.name : 'Chanter Name', canvas.width / 2, 325);

      // Gotra & Sankalpa Meta Line
      ctx.font = 'bold 15px sans-serif';
      ctx.fillStyle = '#B8860B';
      const gotraStr = `GOTRA: ${student?.gotra || 'Veda Gotra'} (Event Purnahuti Sankalpam)  •  ID: ${student?.rollNo || 'RR-STU-001'}`;
      ctx.fillText(gotraStr, canvas.width / 2, 365);

      // Statement
      ctx.font = '15px sans-serif';
      ctx.fillStyle = '#44403C';
      ctx.fillText('for dedicated participation across the sacred 5 Chanting Sections:', canvas.width / 2, 405);

      // 5-Section Achievement Box
      const boxY = 430;
      ctx.fillStyle = '#FFF8E7';
      ctx.strokeStyle = '#E5A93C';
      ctx.lineWidth = 1.5;
      ctx.fillRect(120, boxY, canvas.width - 240, 180);
      ctx.strokeRect(120, boxY, canvas.width - 240, 180);

      const g = student?.sections?.['gayatri-japam'] || {};
      const k = student?.sections?.['karthika-masam'] || {};
      const v = student?.sections?.['vishnu-sahasranamam'] || {};
      const d = student?.sections?.['devi-navaratri'] || {};
      const l = student?.sections?.['lalitha-sahasranamam'] || {};

      ctx.font = '14px sans-serif';
      ctx.fillStyle = '#1C1917';
      ctx.textAlign = 'left';

      ctx.fillText(`• Personal Shloka Gayatri Japam:`, 150, boxY + 35);
      ctx.fillText(`Pledged: ${(g.pledged || 0).toLocaleString()}  |  Completed: ${(g.completed || 0).toLocaleString()}`, 520, boxY + 35);

      ctx.fillText(`• Saturday 1 - Karthika Masam Stotras:`, 150, boxY + 65);
      ctx.fillText(`Pledged: ${(k.pledged || 0).toLocaleString()}  |  Completed: ${(k.completed || 0).toLocaleString()}`, 520, boxY + 65);

      ctx.fillText(`• Saturday 2 - Vishnu Sahasranamam:`, 150, boxY + 95);
      ctx.fillText(`Pledged: ${(v.pledged || 0).toLocaleString()}  |  Completed: ${(v.completed || 0).toLocaleString()}`, 520, boxY + 95);

      ctx.fillText(`• Sunday 1 - Devi Navaratri Stotras:`, 150, boxY + 125);
      ctx.fillText(`Pledged: ${(d.pledged || 0).toLocaleString()}  |  Completed: ${(d.completed || 0).toLocaleString()}`, 520, boxY + 125);

      ctx.fillText(`• Sunday 2 - Lalitha Sahasra Namam:`, 150, boxY + 155);
      ctx.fillText(`Pledged: ${(l.pledged || 0).toLocaleString()}  |  Completed: ${(l.completed || 0).toLocaleString()}`, 520, boxY + 155);

      // Total Completed Line
      ctx.textAlign = 'center';
      const totalCount = student?.totalCount || 0;
      const totalMalas = Math.floor(totalCount / 108);
      ctx.font = 'bold 17px sans-serif';
      ctx.fillStyle = '#8C5B0A';
      ctx.fillText(`TOTAL RECITATIONS COMPLETED: ${totalCount.toLocaleString()}  (${totalMalas} Full Malas)`, canvas.width / 2, boxY + 215);

      // Sacred Shloka
      ctx.font = 'italic 16px serif';
      ctx.fillStyle = '#8C5B0A';
      ctx.fillText('"गायत्री वेदजननी गायत्री पापनाशिनी। गायत्र्यास्तु परं नास्ति दिवि चेह च पावनम्॥"', canvas.width / 2, 705);

      // Signatures & Gold Seal
      const footerY = 800;
      
      // Left Sign
      ctx.strokeStyle = '#78716C';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(180, footerY);
      ctx.lineTo(340, footerY);
      ctx.stroke();
      ctx.font = '14px sans-serif';
      ctx.fillStyle = '#78716C';
      ctx.fillText('Event Coordinator', 260, footerY + 25);

      // Center Verified Seal
      ctx.beginPath();
      ctx.arc(canvas.width / 2, footerY - 15, 42, 0, Math.PI * 2);
      ctx.fillStyle = '#D4AF37';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.font = 'bold 10px sans-serif';
      ctx.fillStyle = '#5C3E00';
      ctx.fillText('PURNAHUTI', canvas.width / 2, footerY - 24);
      ctx.fillText('★', canvas.width / 2, footerY - 12);
      ctx.fillText('SANKALPAM', canvas.width / 2, footerY + 2);

      // Right Sign
      ctx.beginPath();
      ctx.moveTo(canvas.width - 340, footerY);
      ctx.lineTo(canvas.width - 180, footerY);
      ctx.stroke();
      ctx.font = '14px sans-serif';
      ctx.fillStyle = '#78716C';
      ctx.fillText('Head Acharya / Trustee', canvas.width - 260, footerY + 25);

      // Trigger Download
      const link = document.createElement('a');
      link.download = `RR_Purnahuti_Certificate_${student?.rollNo || 'STU'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      window.showToast("Purnahuti certificate downloaded as high-res PNG image!", "success");
    };

    if (logoImg.complete && logoImg.naturalWidth > 0) {
      renderCanvasContent();
    } else {
      logoImg.onload = renderCanvasContent;
      logoImg.onerror = renderCanvasContent;
    }
  }
};
