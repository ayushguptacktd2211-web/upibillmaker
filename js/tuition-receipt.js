try {
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    } catch(e) {}

    // Mobile Hamburger Menu Drawer Toggle
    function toggleMobileMenu() {
      var drawer = document.getElementById('mobile-nav-drawer');
      var btn = document.getElementById('mobile-menu-btn');
      if (drawer) {
        var isHidden = drawer.classList.contains('hidden');
        if (isHidden) {
          drawer.classList.remove('hidden');
          if (btn) {
            btn.setAttribute('aria-expanded', 'true');
            btn.innerHTML = '<i data-lucide="x" id="mobile-menu-icon" class="w-5 h-5"></i>';
          }
        } else {
          drawer.classList.add('hidden');
          if (btn) {
            btn.setAttribute('aria-expanded', 'false');
            btn.innerHTML = '<i data-lucide="menu" id="mobile-menu-icon" class="w-5 h-5"></i>';
          }
        }
        if (window.lucide && typeof lucide.createIcons === 'function') {
          lucide.createIcons();
        }
      }
    }
    window.toggleMobileMenu = toggleMobileMenu;


    try {
      const now = new Date();
      const yr = now.getFullYear();
      const mo = String(now.getMonth() + 1).padStart(2, '0');
      const da = String(now.getDate()).padStart(2, '0');
      const rDateInp = document.getElementById('tuition-date');
      if (rDateInp && !rDateInp.value) rDateInp.value = `${yr}-${mo}-${da}`;
    } catch(e) {}

    let currentTuitionFormat = 'coaching';
    let currentTuitionTheme = 'indigo';

    function setTuitionFormat(fmt) {
      currentTuitionFormat = fmt;
      localStorage.setItem('upibill_tuition_format', fmt);
      const card = document.getElementById('tuition-receipt-preview');
      if (card) {
        card.classList.remove('format-coaching', 'format-tutor', 'format-school');
        card.classList.add('format-' + fmt);
      }
      ['coaching', 'tutor', 'school'].forEach(f => {
        const btn = document.getElementById('btn-fmt-' + f);
        if (btn) {
          if (f === fmt) {
            btn.className = 'px-2.5 py-1 rounded-md transition-all bg-white text-slate-900 shadow-sm font-bold';
          } else {
            btn.className = 'px-2.5 py-1 rounded-md transition-all text-slate-600 hover:text-slate-900 font-semibold';
          }
        }
      });
      const badgeTitle = document.getElementById('prev-tuition-badge-title');
      const statutorySub = document.getElementById('prev-tuition-statutory-sub');
      if (badgeTitle) {
        if (fmt === 'tutor') {
          badgeTitle.innerText = 'HOME TUITION & PRIVATE TUTOR VOUCHER';
          if (statutorySub) statutorySub.innerText = '(Private Coaching & Academic Mentorship • Valid Parent/Student Voucher)';
        } else if (fmt === 'school') {
          badgeTitle.innerText = 'SCHOOL & COLLEGE TERM FEE RECEIPT';
          if (statutorySub) statutorySub.innerText = '(Educational Institution Term Fee • Proof for Section 80C Tax Exemption)';
        } else {
          badgeTitle.innerText = 'COACHING & TUITION FEE RECEIPT';
          if (statutorySub) statutorySub.innerText = '(Tuition & Academic Training Services • Valid Proof for Educational Expense Claim)';
        }
      }
      fitTuitionPreviewToScreen();
    }

    function setTuitionTheme(thm) {
      currentTuitionTheme = thm;
      localStorage.setItem('upibill_tuition_theme', thm);
      const card = document.getElementById('tuition-receipt-preview');
      if (card) {
        card.classList.remove('theme-indigo', 'theme-forest', 'theme-violet', 'theme-mono');
        card.classList.add('theme-' + thm);
      }
      ['indigo', 'forest', 'violet', 'mono'].forEach(t => {
        const btn = document.getElementById('btn-thm-' + t);
        if (btn) {
          if (t === thm) {
            btn.classList.add('bg-white', 'text-slate-900', 'shadow-sm', 'font-bold');
            btn.classList.remove('text-slate-600');
          } else {
            btn.classList.remove('bg-white', 'text-slate-900', 'shadow-sm', 'font-bold');
            btn.classList.add('text-slate-600');
          }
        }
      });
    }

    function switchMobileTab(tab) {
      const colForm = document.getElementById('col-form');
      const colPreview = document.getElementById('col-preview');
      const btnEdit = document.getElementById('mob-tab-edit');
      const btnPreview = document.getElementById('mob-tab-preview');

      if (tab === 'edit') {
        colForm.classList.remove('hidden');
        colPreview.classList.add('hidden');
        btnEdit.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-indigo-600 text-white flex items-center justify-center gap-1.5';
        btnPreview.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1.5';
      } else {
        colForm.classList.add('hidden');
        colPreview.classList.remove('hidden');
        btnEdit.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1.5';
        btnPreview.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-indigo-600 text-white flex items-center justify-center gap-1.5';
      }
    }

    function numberToWordsINR(num) {
      if (isNaN(num) || num <= 0) return 'Zero';
      num = Math.round(num);
      const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
      const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
      function convertLessThanThousand(n) {
        if (n === 0) return '';
        if (n < 20) return a[n];
        const s = b[Math.floor(n / 10)] + ((n % 10 !== 0) ? ' ' + a[n % 10] : ' ');
        return s;
      }
      let str = '';
      const crore = Math.floor(num / 10000000);
      num %= 10000000;
      const lakh = Math.floor(num / 100000);
      num %= 100000;
      const thousand = Math.floor(num / 1000);
      num %= 1000;
      const hundred = Math.floor(num / 100);
      const rem = num % 100;
      if (crore > 0) str += convertLessThanThousand(crore) + 'Crore ';
      if (lakh > 0) str += convertLessThanThousand(lakh) + 'Lakh ';
      if (thousand > 0) str += convertLessThanThousand(thousand) + 'Thousand ';
      if (hundred > 0) str += a[hundred] + 'Hundred ';
      if (rem > 0) str += convertLessThanThousand(rem);
      return str.trim();
    }

    function setTuitionStatus(status) {
      document.getElementById('tuition-status').value = status;
      const btnPending = document.getElementById('btn-tuition-status-pending');
      const btnCash = document.getElementById('btn-tuition-status-cash');
      const btnOnline = document.getElementById('btn-tuition-status-online');

      [btnPending, btnCash, btnOnline].forEach(b => {
        if (b) b.className = 'px-2 py-0.5 text-xs font-medium rounded text-slate-700 hover:text-slate-900';
      });

      if (status === 'pending') {
        if (btnPending) btnPending.className = 'px-2 py-0.5 text-xs font-bold rounded bg-amber-500 text-white shadow-sm';
      } else if (status === 'cash') {
        if (btnCash) btnCash.className = 'px-2 py-0.5 text-xs font-bold rounded bg-blue-600 text-white shadow-sm';
      } else if (status === 'online') {
        if (btnOnline) btnOnline.className = 'px-2 py-0.5 text-xs font-bold rounded bg-blue-600 text-white shadow-sm';
      }
      updateTuition();
    }

    function toggleTuitionStatus() {
      const current = document.getElementById('tuition-status').value;
      if (current === 'cash') setTuitionStatus('online');
      else if (current === 'online') setTuitionStatus('pending');
      else setTuitionStatus('cash');
    }

    function updateTuition() {
      const tutor = document.getElementById('tutor-name').value.trim();
      const student = document.getElementById('student-name').value.trim();
      const sClass = document.getElementById('student-class').value.trim();
      const amt = parseFloat(document.getElementById('fee-amount').value) || 0;
      const month = document.getElementById('fee-month').value.trim();
      const subjects = document.getElementById('fee-subjects').value.trim();
      const upi = document.getElementById('tutor-upi').value.trim();
      const status = document.getElementById('tuition-status').value;

      document.getElementById('prev-tutor-name').innerText = tutor || 'Apex Mathematics & Science Academy';
      document.getElementById('prev-tutor-sig').innerText = tutor || 'Apex Academy';
      document.getElementById('prev-student').innerText = student || 'Aarav Sharma';

      // Optional Student Aadhaar
      const sAadhaar = (document.getElementById('student-aadhaar')?.value || '').trim();
      const sAadhaarRow = document.getElementById('prev-student-aadhaar-row');
      if (sAadhaarRow) {
        if (sAadhaar) {
          sAadhaarRow.classList.remove('hidden');
          const elA = document.getElementById('prev-student-aadhaar');
          if (elA) elA.innerText = sAadhaar;
        } else {
          sAadhaarRow.classList.add('hidden');
        }
      }

      // Optional Academy Bank Details
      const tBName = (document.getElementById('tutor-bank-name')?.value || '').trim();
      const tBAcc = (document.getElementById('tutor-bank-acc')?.value || '').trim();
      const tBIfsc = (document.getElementById('tutor-bank-ifsc')?.value || '').trim();
      const tBankRow = document.getElementById('prev-tuition-bank-row');
      if (tBankRow) {
        if (tBName || tBAcc || tBIfsc) {
          tBankRow.classList.remove('hidden');
          const wrapN = document.getElementById('prev-t-b-name-wrap');
          const wrapA = document.getElementById('prev-t-b-acc-wrap');
          const wrapI = document.getElementById('prev-t-b-ifsc-wrap');
          if (wrapN) wrapN.style.display = tBName ? 'inline' : 'none';
          if (wrapA) wrapA.style.display = tBAcc ? 'inline' : 'none';
          if (wrapI) wrapI.style.display = tBIfsc ? 'inline' : 'none';
          const elN = document.getElementById('prev-t-b-name');
          const elA = document.getElementById('prev-t-b-acc');
          const elI = document.getElementById('prev-t-b-ifsc');
          if (elN) elN.innerText = tBName;
          if (elA) elA.innerText = tBAcc;
          if (elI) elI.innerText = tBIfsc;
        } else {
          tBankRow.classList.add('hidden');
        }
      }
      
      const classElem = document.getElementById('prev-class');
      if (sClass) {
        classElem.style.display = 'block';
        classElem.innerText = sClass;
      } else {
        classElem.style.display = 'none';
      }

      const formattedAmt = '₹' + amt.toLocaleString('en-IN', { minimumFractionDigits: 2 });
      document.getElementById('prev-fee-amt').innerText = formattedAmt;
      const feeTableAmt = document.getElementById('prev-fee-table-amt');
      if (feeTableAmt) feeTableAmt.innerText = formattedAmt;
      const qrAmt = document.getElementById('prev-tuition-qr-amt');
      if (qrAmt) qrAmt.innerText = formattedAmt;

      const wordsEl = document.getElementById('prev-words-text');
      if (wordsEl) {
        wordsEl.innerText = 'Rupees ' + numberToWordsINR(amt) + ' Only';
      }

      const feeMonthVal = month || 'Current Month';
      document.getElementById('prev-fee-month').innerText = feeMonthVal;
      const tableMonthEl = document.getElementById('prev-fee-table-month');
      if (tableMonthEl) tableMonthEl.innerText = feeMonthVal;

      const subjElem = document.getElementById('prev-subjects');
      if (subjects) {
        subjElem.style.display = 'block';
        subjElem.innerText = subjects;
      } else {
        subjElem.style.display = 'none';
      }

      document.getElementById('prev-tutor-upi').innerText = upi || 'apexacademy@demobank';

      const now = new Date();
      document.getElementById('prev-fee-date').innerText = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

      // Update status badges and stamps
      const statusBadge = document.getElementById('prev-tuition-status-badge');
      const qrBlock = document.getElementById('prev-tuition-qr-block');

      if (status === 'cash') {
        if (statusBadge) {
          statusBadge.innerText = 'FULLY PAID (CASH)';
          statusBadge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
        }
        if (qrBlock) qrBlock.classList.add('opacity-40');
      } else if (status === 'online') {
        if (statusBadge) {
          statusBadge.innerText = 'FULLY PAID (UPI / ONLINE)';
          statusBadge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
        }
        if (qrBlock) qrBlock.classList.remove('opacity-40');
      } else {
        if (statusBadge) {
          statusBadge.innerText = 'FEE DUE (PENDING)';
          statusBadge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-amber-700';
        }
        if (qrBlock) qrBlock.classList.remove('opacity-40');
      }

      // QR Code
      const qrBox = document.getElementById('tuition-qr');
      qrBox.innerHTML = '';
      const enableQr = document.getElementById('enable-upi-qr').checked;
      if (!enableQr) {
        if (qrBlock) qrBlock.style.display = 'none';
      } else {
        if (qrBlock) qrBlock.style.display = 'flex';
        const receiverUpi = upi || 'apexacademy@demobank';
        const upiUrl = `upi://pay?pa=${encodeURIComponent(receiverUpi)}&pn=${encodeURIComponent((tutor || 'Tutor').substring(0, 25))}&am=${amt}&cu=INR&tn=${encodeURIComponent('Tuition ' + (month || 'Fee'))}`;
        let rendered = false;
        if (typeof QRCode !== 'undefined') {
          try {
            new QRCode(qrBox, { text: upiUrl, width: 64, height: 64 });
            if (qrBox.querySelector('canvas') || qrBox.querySelector('img')) rendered = true;
          } catch(e) {}
        }
        if (!rendered) {
          const qrImg = document.createElement('img');
          qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(upiUrl)}&size=100x100`;
          qrImg.alt = 'UPI Payment QR Code';
          qrImg.className = 'w-full h-full object-contain';
          qrImg.crossOrigin = 'anonymous';
          qrBox.innerHTML = '';
          qrBox.appendChild(qrImg);
        }
      }

      if (typeof fitTuitionPreviewToScreen === 'function') fitTuitionPreviewToScreen();
      try { debounceSaveTuitionDraft(); } catch(e) {}
    }

    // Auto-Save Draft & Cross-Page Business Sync
    function saveTuitionDraft() {
      try {
        const draft = {
          tutor: document.getElementById('tutor-name')?.value || '',
          student: document.getElementById('student-name')?.value || '',
          sClass: document.getElementById('student-class')?.value || '',
          studentAadhaar: document.getElementById('student-aadhaar')?.value || '',
          amt: document.getElementById('fee-amount')?.value || '',
          month: document.getElementById('fee-month')?.value || '',
          subjects: document.getElementById('fee-subjects')?.value || '',
          upi: document.getElementById('tutor-upi')?.value || '',
          bankName: document.getElementById('tutor-bank-name')?.value || '',
          bankAcc: document.getElementById('tutor-bank-acc')?.value || '',
          bankIfsc: document.getElementById('tutor-bank-ifsc')?.value || '',
          status: document.getElementById('tuition-status')?.value || 'cash'
        };
        localStorage.setItem('upibill_tuition_draft_v1', JSON.stringify(draft));

        if (draft.upi || (draft.tutor && draft.tutor !== 'Apex Mathematics & Science Academy')) {
          let biz = {};
          try { biz = JSON.parse(localStorage.getItem('upibill_business_v3')) || {}; } catch(e){}
          if (draft.tutor && draft.tutor !== 'Apex Mathematics & Science Academy') biz.name = draft.tutor;
          if (draft.upi && !draft.upi.includes('demobank')) biz.upi = draft.upi;
          localStorage.setItem('upibill_business_v3', JSON.stringify(biz));
        }
      } catch(e) {}
    }

    let tuitionSaveTimer;
    function debounceSaveTuitionDraft() {
      clearTimeout(tuitionSaveTimer);
      tuitionSaveTimer = setTimeout(saveTuitionDraft, 400);
    }

    function loadTuitionDraft() {
      try {
        const raw = localStorage.getItem('upibill_tuition_draft_v1');
        if (raw) {
          const d = JSON.parse(raw);
          if (d && (d.tutor || d.student || d.amt)) {
            if (d.tutor) document.getElementById('tutor-name').value = d.tutor;
            if (d.student) document.getElementById('student-name').value = d.student;
            if (d.sClass) document.getElementById('student-class').value = d.sClass;
            if (d.studentAadhaar && document.getElementById('student-aadhaar')) document.getElementById('student-aadhaar').value = d.studentAadhaar;
            if (d.amt) document.getElementById('fee-amount').value = d.amt;
            if (d.month) document.getElementById('fee-month').value = d.month;
            if (d.subjects) document.getElementById('fee-subjects').value = d.subjects;
            if (d.upi) document.getElementById('tutor-upi').value = d.upi;
            if (d.bankName && document.getElementById('tutor-bank-name')) document.getElementById('tutor-bank-name').value = d.bankName;
            if (d.bankAcc && document.getElementById('tutor-bank-acc')) document.getElementById('tutor-bank-acc').value = d.bankAcc;
            if (d.bankIfsc && document.getElementById('tutor-bank-ifsc')) document.getElementById('tutor-bank-ifsc').value = d.bankIfsc;
            if (d.status) setTuitionStatus(d.status);
            updateTuition();
            return true;
          }
        }
      } catch(e) {}

      // Try prefilling from global upibill_business_v3
      try {
        const rawBiz = localStorage.getItem('upibill_business_v3');
        if (rawBiz) {
          const biz = JSON.parse(rawBiz);
          let loadedAny = false;
          if (biz.name && document.getElementById('tutor-name')) { document.getElementById('tutor-name').value = biz.name; loadedAny = true; }
          if (biz.upi && document.getElementById('tutor-upi')) { document.getElementById('tutor-upi').value = biz.upi; loadedAny = true; }
          if (loadedAny) {
            updateTuition();
            return true;
          }
        }
      } catch(e) {}
      return false;
    }

    // Two-Way Live WYSIWYG Editing Sync
    document.querySelectorAll('.editable-field').forEach(el => {
      el.addEventListener('blur', function() {
        const bindId = this.getAttribute('data-bind');
        if (bindId) {
          const formEl = document.getElementById(bindId);
          if (formEl) {
            formEl.value = this.innerText.trim();
            updateTuition();
          }
        }
      });
      el.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.blur();
        }
      });
    });

    document.querySelectorAll('input').forEach(i => i.addEventListener('input', updateTuition));

    // UPI QR Toggle
    const upiQrCb = document.getElementById('enable-upi-qr');
    if (upiQrCb) {
      upiQrCb.addEventListener('change', function(e) {
        const qrBlock = document.getElementById('prev-tuition-qr-block');
        const badge = document.getElementById('tuition-qr-toggle-badge');
        const inputGroup = document.getElementById('tuition-upi-input-group');
        if (e.target.checked) {
          if (badge) { badge.innerText = 'Active'; badge.className = 'text-[10px] font-bold text-indigo-800 bg-indigo-100 px-2 py-0.5 rounded'; }
          if (inputGroup) inputGroup.classList.remove('opacity-40');
        } else {
          if (badge) { badge.innerText = 'Disabled'; badge.className = 'text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded'; }
          if (inputGroup) inputGroup.classList.add('opacity-40');
        }
        updateTuition();
      });
    }

    function loadTuitionSampleData() {
      document.getElementById('tutor-name').value = 'Apex Mathematics & Science Academy';
      document.getElementById('student-name').value = 'Aarav S.';
      document.getElementById('student-class').value = 'Class 10 (CBSE) - Evening Batch';
      document.getElementById('fee-amount').value = '3000';
      document.getElementById('fee-month').value = 'October 2026';
      document.getElementById('fee-subjects').value = 'Mathematics, Physics & Chemistry';
      document.getElementById('tutor-upi').value = 'apexacademy@demobank';
      updateTuition();
    }

    function clearTuitionForm() {
      document.getElementById('tutor-name').value = '';
      document.getElementById('student-name').value = '';
      document.getElementById('student-class').value = '';
      if (document.getElementById('student-aadhaar')) document.getElementById('student-aadhaar').value = '';
      document.getElementById('fee-amount').value = '';
      document.getElementById('fee-month').value = '';
      document.getElementById('fee-subjects').value = '';
      document.getElementById('tutor-upi').value = '';
      if (document.getElementById('tutor-bank-name')) document.getElementById('tutor-bank-name').value = '';
      if (document.getElementById('tutor-bank-acc')) document.getElementById('tutor-bank-acc').value = '';
      if (document.getElementById('tutor-bank-ifsc')) document.getElementById('tutor-bank-ifsc').value = '';
      try { localStorage.removeItem('upibill_tuition_draft_v1'); } catch(e){}
      updateTuition();
    }

    // Helper to generate combined filename: Shopkeeper_Customer_InvNo_UPIBillMaker
    function getTuitionCombinedFilename(ext = 'pdf') {
      const cleanPart = (str, fallback = '') => {
        if (!str) return fallback;
        const cleaned = str.trim()
          .replace(/[^\w\d\s-]/gi, '')
          .replace(/[\s-]+/g, '_')
          .replace(/^_+|_+$/g, '');
        return cleaned || fallback;
      };

      const shop = cleanPart(document.getElementById('tutor-name')?.value || document.getElementById('prev-tutor-name')?.innerText, 'Academy');
      const customer = cleanPart(document.getElementById('student-name')?.value || document.getElementById('prev-student')?.innerText, 'Student');
      const month = cleanPart(document.getElementById('fee-month')?.value || document.getElementById('prev-fee-month')?.innerText, 'Fee');

      const base = `${shop}_${customer}_${month}_UPIBillMaker`;
      return ext ? `${base}.${ext.replace(/^\./, '')}` : base;
    }

    async function renderTuitionCanvas() {
      const card = document.getElementById('tuition-receipt-preview');
      if (!card) throw new Error('Tuition preview container not found');

      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }

      const colPreview = document.getElementById('col-preview');
      const wasHidden = colPreview && (colPreview.classList.contains('hidden') || window.getComputedStyle(colPreview).display === 'none');
      if (wasHidden) {
        colPreview.classList.remove('hidden');
        colPreview.style.display = 'block';
        void colPreview.offsetHeight;
      }

      try {
        if (document.fonts && document.fonts.ready) {
          try { await document.fonts.ready; } catch(e) {}
        }

        const canvas = await html2canvas(card, {
          scale: 3.5,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          logging: false,
          windowWidth: 1200,
          windowHeight: 1800,
          onclone: (clonedDoc) => {
            const clonedCol = clonedDoc.getElementById('col-preview');
            if (clonedCol) {
              clonedCol.style.width = '880px';
              clonedCol.style.minWidth = '880px';
              clonedCol.style.maxWidth = 'none';
              clonedCol.style.overflow = 'visible';
            }
            const clonedCard = clonedDoc.getElementById('tuition-receipt-preview');
            if (clonedCard) {
              clonedCard.style.setProperty('box-shadow', 'none', 'important');
              clonedCard.style.setProperty('outline', 'none', 'important');
              clonedCard.style.transform = 'none';
              clonedCard.style.webkitTransform = 'none';
              clonedCard.style.setProperty('transform', 'none', 'important');
              clonedCard.style.setProperty('-webkit-transform', 'none', 'important');
              const targetW = '794px';
              clonedCard.style.width = targetW;
              clonedCard.style.minWidth = targetW;
              clonedCard.style.maxWidth = targetW;
              clonedCard.style.margin = '0 auto';
              clonedCard.style.borderRadius = '0';
            }
            clonedDoc.querySelectorAll('.editable-field').forEach(el => {
              el.removeAttribute('contenteditable');
              el.style.boxShadow = 'none';
              el.style.background = 'transparent';
              el.style.outline = 'none';
            });
            clonedDoc.querySelectorAll('.no-print').forEach(el => {
              el.style.display = 'none';
            });
            const origQr = document.getElementById('tuition-qr');
            const cloneQr = clonedDoc.getElementById('tuition-qr');
            if (origQr && cloneQr) {
              const origCanvas = origQr.querySelector('canvas');
              if (origCanvas) {
                cloneQr.innerHTML = '';
                const newCvs = clonedDoc.createElement('canvas');
                newCvs.width = origCanvas.width;
                newCvs.height = origCanvas.height;
                const ctx = newCvs.getContext('2d');
                ctx.drawImage(origCanvas, 0, 0);
                newCvs.style.display = 'block';
                cloneQr.appendChild(newCvs);
              }
            }
          }
        });
        return canvas;
      } finally {
        if (wasHidden && colPreview) {
          colPreview.classList.add('hidden');
          colPreview.style.display = '';
        }
      }
    }

    async function getTuitionPNGBlob() {
      const canvas = await renderTuitionCanvas();
      return new Promise((resolve, reject) => {
        if (canvas.toBlob) {
          canvas.toBlob(blob => {
            if (blob) resolve(blob);
            else reject(new Error('Canvas toBlob failed'));
          }, 'image/png');
        } else {
          try {
            const dataUrl = canvas.toDataURL('image/png');
            const binStr = atob(dataUrl.split(',')[1]);
            const len = binStr.length;
            const arr = new Uint8Array(len);
            for (let i = 0; i < len; i++) arr[i] = binStr.charCodeAt(i);
            resolve(new Blob([arr], { type: 'image/png' }));
          } catch(e) { reject(e); }
        }
      });
    }

    async function getTuitionPDFBlob() {
      const canvas = await renderTuitionCanvas();
      const imgData = canvas.toDataURL('image/png');
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
        compress: true
      });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const margin = 8;
      const maxPrintWidth = pdfWidth - (margin * 2);
      const maxSinglePageHeight = pdfHeight - (margin * 2);
      const contentHeight = (canvas.height * maxPrintWidth) / canvas.width;
      
      if (contentHeight <= maxSinglePageHeight * 1.25) {
        const scale = Math.min(1, maxSinglePageHeight / contentHeight);
        const finalW = maxPrintWidth * scale;
        const finalH = contentHeight * scale;
        const xOffset = margin + (maxPrintWidth - finalW) / 2;
        pdf.addImage(imgData, 'PNG', xOffset, margin, finalW, finalH, undefined, 'NONE');
      } else {
        let heightLeft = contentHeight;
        let position = margin;
        pdf.addImage(imgData, 'PNG', margin, position, maxPrintWidth, contentHeight, undefined, 'NONE');
        heightLeft -= maxSinglePageHeight;
        while (heightLeft > 0) {
          position = position - maxSinglePageHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', margin, position, maxPrintWidth, contentHeight, undefined, 'NONE');
          heightLeft -= maxSinglePageHeight;
        }
      }
      return pdf.output('blob');
    }

    async function downloadAsPDF() {
      const btn = (typeof event !== 'undefined' && event) ? (event.currentTarget || event.target) : null;
      const originalText = btn ? btn.innerHTML : '';
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="inline-flex items-center gap-1.5"><svg class="animate-spin h-3.5 w-3.5 text-current inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg> Generating PDF...</span>`;
      }

      try {
        const blob = await getTuitionPDFBlob();
        const filename = getTuitionCombinedFilename('pdf');
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = filename;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 1500);

        showDownloadToast('Tuition Fee Receipt PDF downloaded successfully!');
      } catch (err) {
        console.error('PDF error:', err);
        showDownloadToast('Notice: Opening Print view for PDF...');
        setTimeout(() => { window.print(); }, 400);
      } finally {
        if (wasHidden && colPreview) {
          colPreview.classList.add('hidden');
          colPreview.style.display = '';
        }
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalText;
          if (window.lucide) lucide.createIcons();
        }
      }
    }

    async function downloadAsPNG() {
      const btn = (typeof event !== 'undefined' && event) ? (event.currentTarget || event.target) : null;
      const originalText = btn ? btn.innerHTML : '';
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="inline-flex items-center gap-1.5"><svg class="animate-spin h-3.5 w-3.5 text-current inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg> Generating...</span>`;
      }

      try {
        const blob = await getTuitionPNGBlob();
        const filename = getTuitionCombinedFilename('png');
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.download = filename;
        a.href = url;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }, 1500);

        showDownloadToast('Tuition Fee Receipt PNG downloaded successfully!');
      } catch (err) {
        console.error('Download error:', err);
        showDownloadToast('Notice: Opening Print/PDF view...');
        setTimeout(() => { window.print(); }, 400);
      } finally {
        if (wasHidden && colPreview) {
          colPreview.classList.add('hidden');
          colPreview.style.display = '';
        }
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalText;
          if (window.lucide) lucide.createIcons();
        }
      }
    }

    function openTuitionShareModal() {
      const shop = document.getElementById('tutor-name')?.value || document.getElementById('prev-tutor-name')?.innerText || 'Tuition / Academy';
      const student = document.getElementById('student-name')?.value || document.getElementById('prev-student')?.innerText || 'Student';
      const phone = document.getElementById('student-phone')?.value || '';
      const cls = document.getElementById('student-class')?.value || document.getElementById('prev-class')?.innerText || '';
      const month = document.getElementById('fee-month')?.value || document.getElementById('prev-fee-month')?.innerText || 'Fee';
      const recNo = document.getElementById('receipt-no')?.value || document.getElementById('prev-rec-no')?.innerText || 'Receipt';
      const amount = document.getElementById('fee-amount')?.value || document.getElementById('prev-fee-amt')?.innerText || '₹0.00';
      const upi = document.getElementById('tutor-upi')?.value || document.getElementById('prev-tutor-upi')?.innerText || '';
      const status = document.getElementById('fee-status')?.value || 'paid';

      let message = `*TUITION & COACHING FEE RECEIPT*\n` +
        `*Academy/Tutor:* ${shop}\n` +
        `*Student:* ${student}\n` +
        (cls ? `*Class/Batch:* ${cls}\n` : '') +
        `*Fee Month:* ${month}\n` +
        `*Receipt No:* ${recNo}\n` +
        `*Total Amount:* ₹${amount}\n` +
        `*Payment Status:* ${status === 'online' || status === 'paid' ? 'PAID / SETTLED' : 'DUE / PENDING'}\n\n`;

      if (status !== 'online' && status !== 'paid' && upi) {
        const amtClean = String(amount).replace(/[^0-9.]/g, '');
        const upiLink = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(shop)}&am=${encodeURIComponent(amtClean)}&cu=INR&tn=${encodeURIComponent('Fee ' + month)}`;
        message += `*Pay Fee via UPI (Pre-filled):*\n` +
          `${upiLink}\n\n` +
          `Or scan the QR code on your fee receipt. Payee UPI ID: *${upi}*\n`;
      } else {
        message += `Tuition fee payment received with thanks. Keep up the good studies!\n`;
      }

      message += `_Generated via upibillmaker.com_`;

      if (window.openBillShareModal) {
        window.openBillShareModal({
          title: `Tuition Fee Receipt (${month})`,
          filename: getTuitionCombinedFilename('pdf').replace(/\.pdf$/i, ''),
          customerPhone: phone,
          text: message,
          onGetPNGBlob: getTuitionPNGBlob,
          onGetPDFBlob: getTuitionPDFBlob,
          onDownloadPNG: downloadAsPNG,
          onDownloadPDF: downloadAsPDF,
          onPrint: printTuitionReceipt
        });
      }
    }
    window.openTuitionShareModal = openTuitionShareModal;

    function fallbackDataURL(canvas, filename) {
      const a = document.createElement('a');
      a.download = filename;
      a.href = canvas.toDataURL('image/png');
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { document.body.removeChild(a); }, 1000);
    }

    function showDownloadToast(msg) {
      let toast = document.getElementById('download-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'download-toast';
        toast.className = 'fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 transition-all transform duration-300 opacity-0 translate-y-3 pointer-events-none';
        document.body.appendChild(toast);
      }
      toast.innerText = msg;
      toast.classList.remove('opacity-0', 'translate-y-3');
      toast.classList.add('opacity-100', 'translate-y-0');
      setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'translate-y-3');
      }, 3000);
    }

    document.querySelectorAll('input').forEach(i => i.addEventListener('input', updateTuition));

    // Responsive Mobile Fit to Screen for Tuition Receipt Preview
    let isTuitionFitToScreen = true;

    let isTuitionPrintingActive = false;

    // Clean Reset Preview Scale Before Printing
    function resetTuitionPreviewScaleForPrint() {
      const container = document.getElementById('tuition-receipt-preview');
      const viewport = document.getElementById('tuition-preview-viewport');
      if (container) {
        container.style.setProperty('transition', 'none', 'important');
        container.style.setProperty('-webkit-transition', 'none', 'important');
        container.style.removeProperty('transform');
        container.style.removeProperty('-webkit-transform');
        container.style.removeProperty('transform-origin');
        container.style.removeProperty('-webkit-transform-origin');
        container.style.removeProperty('min-width');
        container.style.removeProperty('max-width');
        container.style.removeProperty('width');
        container.style.transform = 'none';
        container.style.webkitTransform = 'none';
        container.style.minWidth = '0';
        container.style.width = '100%';
        container.style.maxWidth = '100%';
      }
      if (viewport) {
        viewport.style.removeProperty('height');
        viewport.style.removeProperty('min-height');
        viewport.style.removeProperty('max-height');
        viewport.style.height = 'auto';
      }
    }

    function restoreTuitionScaleAfterPrint() {
      isTuitionPrintingActive = false;
      const container = document.getElementById('tuition-receipt-preview');
      if (container) {
        container.style.removeProperty('transition');
        container.style.removeProperty('-webkit-transition');
      }
      fitTuitionPreviewToScreen();
    }

    window.addEventListener('beforeprint', () => {
      isTuitionPrintingActive = true;
      resetTuitionPreviewScaleForPrint();
    });
    window.addEventListener('afterprint', () => {
      setTimeout(() => {
        restoreTuitionScaleAfterPrint();
      }, 300);
    });

    // High Reliability Tuition Receipt Print Invocation
    function printTuitionReceipt() {
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      const colPreview = document.getElementById('col-preview');
      if (colPreview) colPreview.classList.remove('hidden');

      isTuitionPrintingActive = true;
      window.scrollTo(0, 0);
      resetTuitionPreviewScaleForPrint();

      // Set document.title to combined filename so browser "Save as PDF" defaults to it
      const originalTitle = document.title;
      document.title = getTuitionCombinedFilename('');

      const restoreHandler = () => {
        window.removeEventListener('focus', restoreHandler);
        window.removeEventListener('touchstart', restoreHandler);
        window.removeEventListener('pointerdown', restoreHandler);
        document.title = originalTitle;
        setTimeout(() => {
          restoreTuitionScaleAfterPrint();
        }, 800);
      };

      // Listen for window re-focus or touch after user dismisses print sheet (delayed to prevent premature firing)
      setTimeout(() => {
        window.addEventListener('focus', restoreHandler, { once: true });
        window.addEventListener('touchstart', restoreHandler, { once: true });
        window.addEventListener('pointerdown', restoreHandler, { once: true });
      }, 1500);

      setTimeout(() => {
        window.print();
      }, 80);
    }

    function fitTuitionPreviewToScreen() {
      if (isTuitionPrintingActive || (window.matchMedia && window.matchMedia('print').matches)) {
        return;
      }
      const container = document.getElementById('tuition-receipt-preview');
      const viewport = document.getElementById('tuition-preview-viewport');
      if (!container || !viewport) return;

      const baseWidth = 680;
      const cs = window.getComputedStyle(viewport);
      const padLeft = parseFloat(cs.paddingLeft) || 12;
      const padRight = parseFloat(cs.paddingRight) || 12;
      const padTop = parseFloat(cs.paddingTop) || 12;
      const padBottom = parseFloat(cs.paddingBottom) || 12;
      const padX = padLeft + padRight;
      const padY = padTop + padBottom;

      const clientWidth = viewport.clientWidth || window.innerWidth;
      const availableWidth = Math.max(240, clientWidth - padX);

      if (availableWidth < baseWidth && isTuitionFitToScreen) {
        viewport.classList.add('is-fit-screen');
        viewport.classList.remove('is-scrollable');
        const scale = Math.min(1, Math.max(0.35, availableWidth / baseWidth));

        container.style.width = baseWidth + 'px';
        container.style.minWidth = baseWidth + 'px';
        container.style.transformOrigin = 'top center';
        container.style.transform = `scale(${scale})`;
        viewport.style.height = Math.ceil(container.offsetHeight * scale + padY + 36) + 'px';
      } else {
        viewport.classList.remove('is-fit-screen');
        container.style.width = '';
        container.style.minWidth = '';
        container.style.transform = 'none';
        viewport.style.height = 'auto';
      }
    }

    // Dynamic Direction for Floating Button (View Bill vs Edit Form)
    function updateTuitionFloatingBtnState() {
      const floatBtn = document.getElementById('floating-view-btn');
      const floatText = document.getElementById('floating-view-text');
      const floatIcon = document.getElementById('floating-view-icon');
      if (!floatBtn) return;

      const previewEl = document.getElementById('col-preview');
      if (!previewEl) return;

      const rect = previewEl.getBoundingClientRect();
      const isPreviewVisible = rect.top < (window.innerHeight * 0.6) && rect.bottom > 200;

      if (isPreviewVisible) {
        floatBtn.setAttribute('href', '#col-form');
        if (floatText) floatText.innerText = 'Edit Form ↓';
        if (floatIcon) {
          floatIcon.setAttribute('data-lucide', 'edit-3');
          if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
        }
      } else {
        floatBtn.setAttribute('href', '#col-preview');
        if (floatText) floatText.innerText = 'Live Preview ↑';
        if (floatIcon) {
          floatIcon.setAttribute('data-lucide', 'eye');
          if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
        }
      }
    }

    // Auto-hide floating button when typing in inputs on mobile
    document.addEventListener('focusin', (e) => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) {
        document.body.classList.add('input-is-focused');
      }
    });

    document.addEventListener('focusout', (e) => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) {
        document.body.classList.remove('input-is-focused');
      }
    });

    window.addEventListener('resize', fitTuitionPreviewToScreen);
    window.addEventListener('scroll', updateTuitionFloatingBtnState, { passive: true });

    function escapeHTML(str) {
      return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]);
    }

    // 1-Click Quick Preset Tuition Fee & Custom Presets Manager
    const defaultQuickTuitionPresets = [
      { label: 'Single Sub', amount: 1500 },
      { label: 'Science + Maths', amount: 3000 },
      { label: 'Full Academic', amount: 5000 },
      { label: 'Quarterly Foundation', amount: 8500 },
      { label: 'Crash Course', amount: 12000 }
    ];

    function getActiveQuickTuitionPresets() {
      try {
        const saved = localStorage.getItem('upibill_custom_quick_tuition_presets');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch(e) {}
      return defaultQuickTuitionPresets;
    }

    function renderQuickTuitionChips() {
      const container = document.getElementById('quick-tuition-chips-container');
      if (!container) return;
      const presets = getActiveQuickTuitionPresets();
      container.innerHTML = '';
      presets.forEach(p => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-[11px] bg-white hover:bg-indigo-100 text-indigo-900 border border-indigo-300 px-2.5 py-1 rounded-full font-medium transition cursor-pointer shadow-sm hover:scale-[1.02] flex items-center gap-1 active:scale-95';
        btn.innerHTML = `<span class="text-indigo-700 font-bold">+</span> <span>₹${Number(p.amount).toLocaleString('en-IN')}</span> <span class="text-slate-500 font-normal">(${escapeHTML(p.label)})</span>`;
        btn.onclick = () => quickSetTuitionFee(p.amount);
        container.appendChild(btn);
      });

      // Edit / Customize Action Button
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'text-[10px] font-bold text-indigo-800 hover:text-indigo-950 bg-indigo-100 hover:bg-indigo-200 border border-dashed border-indigo-400 px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer';
      editBtn.innerHTML = `<i data-lucide="edit-3" class="w-3 h-3 text-indigo-700"></i> <span>Edit / Add Presets ⚙️</span>`;
      editBtn.onclick = () => openQuickTuitionModal();
      container.appendChild(editBtn);

      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function quickSetTuitionFee(amount) {
      const amtInput = document.getElementById('fee-amount');
      if (amtInput) {
        amtInput.value = amount;
        updateTuition();
        showDownloadToast(`Fee set to ₹${Number(amount).toLocaleString('en-IN')}`);
      }
    }

    // Modal Operations for Custom Quick Tuition Presets
    function openQuickTuitionModal() {
      const modal = document.getElementById('quick-tuition-modal');
      const list = document.getElementById('quick-tuition-editor-list');
      if (!modal || !list) return;

      const presets = getActiveQuickTuitionPresets();
      list.innerHTML = '';
      presets.forEach(p => {
        renderQuickTuitionEditorRow(p.label, p.amount);
      });
      if (presets.length === 0) {
        addEmptyQuickTuitionRow();
      }
      modal.classList.remove('hidden');
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function closeQuickTuitionModal() {
      const modal = document.getElementById('quick-tuition-modal');
      if (modal) modal.classList.add('hidden');
    }

    function renderQuickTuitionEditorRow(label = '', amount = '') {
      const list = document.getElementById('quick-tuition-editor-list');
      if (!list) return;
      const div = document.createElement('div');
      div.className = 'quick-tuition-row flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200';
      div.innerHTML = `
        <div class="flex-1 min-w-0">
          <input type="text" class="qt-label w-full text-xs px-2.5 py-1.5 bg-white rounded border border-slate-300 focus:ring-2 focus:ring-indigo-500 font-medium" placeholder="Preset Label (e.g. Science Batch, 1-on-1)" value="${escapeHTML(label)}">
        </div>
        <div class="w-28 shrink-0">
          <div class="relative">
            <span class="absolute left-2 top-1.5 text-xs text-slate-400 font-bold">₹</span>
            <input type="number" step="any" min="0" class="qt-amount w-full text-xs pl-5 pr-2 py-1.5 bg-white rounded border border-slate-300 font-mono font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500" placeholder="0" value="${amount !== '' ? amount : ''}">
          </div>
        </div>
        <button type="button" onclick="this.closest('.quick-tuition-row').remove()" class="text-slate-400 hover:text-rose-600 p-1.5 rounded hover:bg-rose-50 transition-colors cursor-pointer shrink-0" title="Delete">
          <i data-lucide="trash-2" class="w-4 h-4 text-rose-500"></i>
        </button>
      `;
      list.appendChild(div);
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function addEmptyQuickTuitionRow() {
      renderQuickTuitionEditorRow('', '');
      const list = document.getElementById('quick-tuition-editor-list');
      if (list && list.lastElementChild) {
        const inp = list.lastElementChild.querySelector('.qt-label');
        if (inp) inp.focus();
      }
    }

    function saveCustomQuickTuitionPresets() {
      const rows = document.querySelectorAll('.quick-tuition-row');
      const presets = [];
      rows.forEach(r => {
        const label = r.querySelector('.qt-label')?.value.trim();
        const amount = parseFloat(r.querySelector('.qt-amount')?.value) || 0;
        if (label && amount > 0) {
          presets.push({ label, amount });
        }
      });

      if (presets.length === 0) {
        alert('Please add at least 1 valid preset with label and amount, or click Reset Defaults.');
        return;
      }

      try {
        localStorage.setItem('upibill_custom_quick_tuition_presets', JSON.stringify(presets));
      } catch(e) {}

      renderQuickTuitionChips();
      closeQuickTuitionModal();
      showDownloadToast('Fee presets saved! 1-Tap buttons updated.');
    }

    function resetQuickTuitionToDefault() {
      if (confirm('Reset fee presets to standard defaults?')) {
        try {
          localStorage.removeItem('upibill_custom_quick_tuition_presets');
        } catch(e) {}
        renderQuickTuitionChips();
        openQuickTuitionModal();
        showDownloadToast('Reset to standard fee presets.');
      }
    }

    // Tuition Section Customization State
    const tuitionSectionVisibility = {
      'col-sno': true,
      'col-month': true,
      'sec-student': true,
      'sec-words': true,
      'sec-qr': true,
      'sec-sig': true,
      'sec-status': true
    };

    function toggleSectionCustomizer() {
      const drawer = document.getElementById('section-customizer-drawer');
      if (drawer) {
        drawer.classList.toggle('hidden');
      }
    }

    function toggleBillSection(sectionKey, isVisible) {
      tuitionSectionVisibility[sectionKey] = isVisible;
      const chk = document.getElementById(`chk-${sectionKey}`) || document.getElementById(`chk-col-${sectionKey}`);
      if (chk) chk.checked = isVisible;
      applyTuitionSectionVisibility();
    }

    function hideBillSection(sectionKey) {
      toggleBillSection(sectionKey, false);
      const label = sectionKey.replace('col-', '').replace('sec-', '').replace('-', ' ');
      showDownloadToast(`Hidden "${label}" - Use 'Customize Receipt' to restore`);
    }

    function applyTuitionSectionVisibility() {
      const preview = document.getElementById('tuition-receipt-preview');
      if (!preview) return;

      preview.classList.toggle('hide-col-sno', !tuitionSectionVisibility['col-sno']);
      preview.classList.toggle('hide-col-month', !tuitionSectionVisibility['col-month']);
      preview.classList.toggle('hide-sec-student', !tuitionSectionVisibility['sec-student']);
      preview.classList.toggle('hide-sec-words', !tuitionSectionVisibility['sec-words']);
      preview.classList.toggle('hide-sec-qr', !tuitionSectionVisibility['sec-qr']);
      preview.classList.toggle('hide-sec-sig', !tuitionSectionVisibility['sec-sig']);
      preview.classList.toggle('hide-sec-status', !tuitionSectionVisibility['sec-status']);

      // Adjust colspan of total row if columns are hidden
      const tdTotal = document.getElementById('td-total-label');
      if (tdTotal) {
        let cols = 3;
        if (!tuitionSectionVisibility['col-sno']) cols--;
        if (!tuitionSectionVisibility['col-month']) cols--;
        tdTotal.colSpan = Math.max(1, cols);
      }
    }

    function resetSectionVisibility() {
      Object.keys(tuitionSectionVisibility).forEach(k => {
        tuitionSectionVisibility[k] = true;
        const chk = document.getElementById(`chk-${k}`) || document.getElementById(`chk-col-${k}`);
        if (chk) chk.checked = true;
      });
      applyTuitionSectionVisibility();
      showDownloadToast('All receipt sections restored');
    }

    function initSectionVisibility() {
      applyTuitionSectionVisibility();
    }

    function initTuitionApp() {
      try {
        if (window.lucide && typeof lucide.createIcons === 'function') {
          lucide.createIcons();
        }
      } catch(e) {}
      try {
        const savedFmt = localStorage.getItem('upibill_tuition_format') || 'coaching';
        setTuitionFormat(savedFmt);
        const savedThm = localStorage.getItem('upibill_tuition_theme') || 'indigo';
        setTuitionTheme(savedThm);
      } catch(e) {}
      try {
        const hasDraft = loadTuitionDraft();
        if (!hasDraft) {
          loadTuitionSampleData();
        }
      } catch(e) {
        try { loadTuitionSampleData(); } catch(err) {}
      }
      try { renderQuickTuitionChips(); } catch(e) {}
      try { initSectionVisibility(); } catch(e) {}
      try { fitTuitionPreviewToScreen(); } catch(e) {}
      try { updateTuitionFloatingBtnState(); } catch(e) {}

      window.addEventListener('beforeunload', () => {
        try { saveTuitionDraft(); } catch(e) {}
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initTuitionApp);
    } else {
      initTuitionApp();
    }
