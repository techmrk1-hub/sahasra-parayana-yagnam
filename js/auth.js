/**
 * auth.js - Student-Only Authentication Engine (Mobile OTP & Gmail Credentials)
 * Vidya Parayana Student App
 */

import { StorageService } from './storage.js';
import { RosterService } from './roster.js';

export const AuthService = {
  activePendingStudent: null,
  otpCountdownInterval: null,

  init(onAuthSuccess, onAuthLogout) {
    this.onAuthSuccess = onAuthSuccess;
    this.onAuthLogout = onAuthLogout;

    this.bindEvents();
    this.checkExistingSession();
  },

  bindEvents() {
    // 1. Tab switching (Mobile vs Gmail)
    const tabMobile = document.getElementById('tabMobileAuth');
    const tabGmail = document.getElementById('tabGmailAuth');
    const mobileForm = document.getElementById('mobileAuthForm');
    const gmailForm = document.getElementById('gmailAuthForm');

    if (tabMobile && tabGmail) {
      tabMobile.addEventListener('click', () => {
        tabMobile.classList.add('active');
        tabGmail.classList.remove('active');
        mobileForm.style.display = 'block';
        gmailForm.style.display = 'none';
      });

      tabGmail.addEventListener('click', () => {
        tabGmail.classList.add('active');
        tabMobile.classList.remove('active');
        mobileForm.style.display = 'none';
        gmailForm.style.display = 'block';
      });
    }

    // 2. Mobile Auth Submit (Step 1: Send OTP)
    if (mobileForm) {
      mobileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleSendOtp();
      });
    }

    // 3. Verify OTP Button (Step 2)
    const verifyOtpBtn = document.getElementById('verifyOtpBtn');
    if (verifyOtpBtn) {
      verifyOtpBtn.addEventListener('click', () => {
        this.handleVerifyOtp();
      });
    }

    // 4. Auto-fill OTP Helper
    const autoFillOtpBtn = document.getElementById('autoFillOtpBtn');
    if (autoFillOtpBtn) {
      autoFillOtpBtn.addEventListener('click', () => {
        const otpInput = document.getElementById('otpCodeInput');
        if (otpInput) otpInput.value = '108108';
      });
    }

    // 5. Change Mobile Number
    const changeMobileBtn = document.getElementById('changeMobileBtn');
    if (changeMobileBtn) {
      changeMobileBtn.addEventListener('click', () => {
        this.resetMobileStep();
      });
    }

    // 6. Gmail Auth Submit
    if (gmailForm) {
      gmailForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleGmailLogin();
      });
    }

    // 7. Student Header Profile Dropdown
    const studentProfileWidget = document.getElementById('studentProfileWidget');
    const studentMenuBtn = document.getElementById('studentMenuBtn');
    const profileDropdown = document.getElementById('profileDropdown');
    const logoutBtn = document.getElementById('logoutBtn');

    if (studentProfileWidget && profileDropdown) {
      studentProfileWidget.addEventListener('click', (e) => {
        e.stopPropagation();
        profileDropdown.classList.toggle('open');
      });

      document.addEventListener('click', () => {
        profileDropdown.classList.remove('open');
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.logout();
      });
    }
  },

  handleSendOtp() {
    const countryCode = document.getElementById('mobileCountryCode').value;
    const phoneInput = document.getElementById('studentMobileInput');
    const phone = phoneInput.value.trim().replace(/\D/g, '');

    if (phone.length < 10) {
      window.showToast('Please enter a valid 10-digit mobile number', 'error');
      return;
    }

    // Check if phone belongs to an authorized student in the Roster
    const student = StorageService.findEnrolledStudent(phone);

    if (!student) {
      window.showToast(`Mobile ${phone} is not in the enrolled student list. Contact coordinator or upload class Excel sheet!`, 'error');
      return;
    }

    this.activePendingStudent = student;

    // Show Step 2
    document.getElementById('mobileStep1').style.display = 'none';
    document.getElementById('mobileStep2').style.display = 'block';
    document.getElementById('displayOtpPhone').textContent = `${countryCode} ${phone.slice(0, 3)}••••${phone.slice(-3)}`;
    
    // Start 30s resend timer
    this.startOtpTimer();

    window.showToast(`6-Digit OTP sent to ${phone} (Demo OTP: 108108)`, 'success');
  },

  handleVerifyOtp() {
    const otpInput = document.getElementById('otpCodeInput');
    const code = otpInput.value.trim();

    if (!code || code.length !== 6) {
      window.showToast('Please enter the 6-digit OTP code', 'error');
      return;
    }

    // For sacred demonstration, 108108 is the designated master verification code
    if (code !== '108108' && code !== '123456') {
      window.showToast('Invalid OTP. Please check the code or tap "Auto-fill"', 'error');
      return;
    }

    if (!this.activePendingStudent) {
      window.showToast('Session expired. Please try again', 'error');
      this.resetMobileStep();
      return;
    }

    // Login successful!
    this.completeLogin(this.activePendingStudent);
  },

  handleGmailLogin() {
    const emailInput = document.getElementById('studentGmailInput');
    const rollInput = document.getElementById('studentRollInput');
    const email = emailInput.value.trim().toLowerCase();
    const roll = rollInput.value.trim();

    if (!email || !email.includes('@')) {
      window.showToast('Please enter a valid student Gmail address', 'error');
      return;
    }

    // Check against authorized Student Roster
    let student = StorageService.findEnrolledStudent(email);
    if (!student && roll) {
      student = StorageService.findEnrolledStudent(roll);
    }

    if (!student) {
      window.showToast(`Student with Gmail "${email}" not found on the roster. Check spelling or import your class Excel list.`, 'error');
      return;
    }

    this.completeLogin(student);
  },

  completeLogin(student) {
    StorageService.setCurrentStudent(student);
    this.updateHeaderProfile(student);

    window.showToast(`Welcome, ${student.name}! Access Granted to Parayana Counter.`, 'success');
    
    if (this.onAuthSuccess) {
      this.onAuthSuccess(student);
    }
  },

  updateHeaderProfile(student) {
    const widget = document.getElementById('studentProfileWidget');
    const avatar = document.getElementById('headerStudentAvatar');
    const nameMini = document.getElementById('headerStudentName');
    const rollMini = document.getElementById('headerStudentRoll');
    const dropName = document.getElementById('dropdownFullName');
    const dropEmail = document.getElementById('dropdownEmailOrPhone');
    const dropInst = document.getElementById('dropdownInstitution');
    const mainNav = document.getElementById('mainNavigation');

    if (student) {
      if (widget) widget.style.display = 'flex';
      if (mainNav) mainNav.style.display = 'block';
      if (avatar) avatar.textContent = student.name.slice(0, 2).toUpperCase();
      if (nameMini) nameMini.textContent = student.name;
      if (rollMini) rollMini.textContent = student.rollNo;
      if (dropName) dropName.textContent = student.name;
      if (dropEmail) dropEmail.textContent = student.gmail || student.mobile;
      if (dropInst) dropInst.textContent = student.institution || student.batch;
    } else {
      if (widget) widget.style.display = 'none';
      if (mainNav) mainNav.style.display = 'none';
    }
  },

  checkExistingSession() {
    const student = StorageService.getCurrentStudent();
    if (student) {
      this.updateHeaderProfile(student);
      if (this.onAuthSuccess) {
        this.onAuthSuccess(student);
      }
    } else {
      this.updateHeaderProfile(null);
      if (this.onAuthLogout) {
        this.onAuthLogout();
      }
    }
  },

  resetMobileStep() {
    clearInterval(this.otpCountdownInterval);
    document.getElementById('mobileStep1').style.display = 'block';
    document.getElementById('mobileStep2').style.display = 'none';
    const otpInput = document.getElementById('otpCodeInput');
    if (otpInput) otpInput.value = '';
    this.activePendingStudent = null;
  },

  startOtpTimer() {
    let timeLeft = 30;
    const timerText = document.getElementById('resendTimerText');
    const resendBtn = document.getElementById('resendOtpBtn');
    
    if (resendBtn) resendBtn.style.display = 'none';
    if (timerText) {
      timerText.style.display = 'inline';
      timerText.innerHTML = `Resend OTP in <strong>${timeLeft}s</strong>`;
    }

    clearInterval(this.otpCountdownInterval);
    this.otpCountdownInterval = setInterval(() => {
      timeLeft--;
      if (timeLeft <= 0) {
        clearInterval(this.otpCountdownInterval);
        if (timerText) timerText.style.display = 'none';
        if (resendBtn) resendBtn.style.display = 'inline';
      } else {
        if (timerText) timerText.innerHTML = `Resend OTP in <strong>${timeLeft}s</strong>`;
      }
    }, 1000);
  },

  logout() {
    StorageService.setCurrentStudent(null);
    this.updateHeaderProfile(null);
    this.resetMobileStep();
    window.showToast('Student session ended securely.', 'info');
    if (this.onAuthLogout) {
      this.onAuthLogout();
    }
  }
};
