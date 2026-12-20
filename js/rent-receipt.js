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
      const rentDateInp = document.getElementById('rent-date');
      if (rentDateInp && !rentDateInp.value) rentDateInp.value = `${yr}-${mo}-${da}`;
    } catch(e) {}

    let currentRentFormat = 'hra';
    let currentRentTheme = 'emerald';

    function setRentFormat(fmt) {
      currentRentFormat = fmt;
      localStorage.setItem('upibill_rent_format', fmt);
      const card = document.getElementById('rent-receipt-preview');
      if (card) {
        card.classList.remove('format-hra', 'format-residential', 'format-commercial');
        card.classList.add('format-' + fmt);
      }
      ['hra', 'residential', 'commercial'].forEach(f => {
        const btn = document.getElementById('btn-fmt-' + f);
        if (btn) {
          if (f === fmt) {
            btn.className = 'px-2.5 py-1 rounded-md transition-all bg-white text-slate-900 shadow-sm font-bold';
          } else {
            btn.className = 'px-2.5 py-1 rounded-md transition-all text-slate-600 hover:text-slate-900 font-semibold';
          }
        }
      });
      const badgeTitle = document.getElementById('prev-rent-badge-title');
      const statutorySub = document.getElementById('prev-rent-statutory-sub');
      const heading = document.getElementById('prev-rent-heading');
      if (badgeTitle) {
        if (fmt === 'residential') {
          badgeTitle.innerText = 'RESIDENTIAL RENT VOUCHER';
          if (statutorySub) statutorySub.innerText = '(Monthly Apartment / Flat Rent Payment Acknowledgment)';
          if (heading) heading.innerText = 'HOUSE RENT VOUCHER';
        } else if (fmt === 'commercial') {
          badgeTitle.innerText = 'COMMERCIAL LEASE RENT MEMO';
          if (statutorySub) statutorySub.innerText = '(Commercial Property & Office Lease Payment Receipt)';
          if (heading) heading.innerText = 'COMMERCIAL RENT RECEIPT';
        } else {
          badgeTitle.innerText = 'HOUSE RENT RECEIPT (HRA EXEMPTION PROOF)';
          if (statutorySub) statutorySub.innerText = '(Under Section 10(13A) of Income Tax Act, 1961 • Rule 26C of Income Tax Rules, 1962)';
          if (heading) heading.innerText = 'RECEIPT OF HOUSE RENT';
        }
      }
      fitRentPreviewToScreen();
    }

    function setRentTheme(thm) {
      currentRentTheme = thm;
      localStorage.setItem('upibill_rent_theme', thm);
      const card = document.getElementById('rent-receipt-preview');
      if (card) {
        card.classList.remove('theme-emerald', 'theme-stamp', 'theme-slate', 'theme-mono');
        card.classList.add('theme-' + thm);
      }
      ['emerald', 'stamp', 'slate', 'mono'].forEach(t => {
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
        btnEdit.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-emerald-600 text-white flex items-center justify-center gap-1.5';
        btnPreview.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1.5';
      } else {
        colForm.classList.add('hidden');
        colPreview.classList.remove('hidden');
        btnEdit.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1.5';
        btnPreview.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-emerald-600 text-white flex items-center justify-center gap-1.5';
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

    let currentSigMode = 'cursive'; // 'cursive', 'upload', 'pen'
    let uploadedSigData = null;

    function setRentStatus(status) {
      document.getElementById('rent-status').value = status;
      const btnPending = document.getElementById('btn-rent-status-pending');
      const btnCash = document.getElementById('btn-rent-status-cash');
      const btnOnline = document.getElementById('btn-rent-status-online');
      const stampCb = document.getElementById('enable-revenue-stamp');

      [btnPending, btnCash, btnOnline].forEach(b => {
        if (b) b.className = 'px-2 py-0.5 text-xs font-medium rounded text-slate-700 hover:text-slate-900';
      });

      if (status === 'pending') {
        if (btnPending) btnPending.className = 'px-2 py-0.5 text-xs font-bold rounded bg-amber-500 text-white shadow-sm';
      } else if (status === 'cash') {
        if (btnCash) btnCash.className = 'px-2 py-0.5 text-xs font-bold rounded bg-emerald-600 text-white shadow-sm';
        const amt = parseFloat(document.getElementById('rent-amount').value) || 0;
        if (amt > 5000 && stampCb) stampCb.checked = true;
      } else if (status === 'online') {
        if (btnOnline) btnOnline.className = 'px-2 py-0.5 text-xs font-bold rounded bg-emerald-600 text-white shadow-sm';
        if (stampCb) stampCb.checked = false;
      }
      updateRent();
    }

    function toggleRentStatus() {
      const current = document.getElementById('rent-status').value;
      if (current === 'online') setRentStatus('cash');
      else if (current === 'cash') setRentStatus('pending');
      else setRentStatus('online');
    }

    function setSignatureMode(mode) {
      currentSigMode = mode;
      const btnCursive = document.getElementById('btn-sig-cursive');
      const btnUpload = document.getElementById('btn-sig-upload');
      const btnPen = document.getElementById('btn-sig-pen');
      const uploadBox = document.getElementById('sig-upload-box');

      [btnCursive, btnUpload, btnPen].forEach(b => {
        if (b) b.className = 'p-2 text-xs font-bold rounded-lg border border-slate-300 bg-white text-slate-700 text-center';
      });

      if (mode === 'upload') {
        if (btnUpload) btnUpload.className = 'p-2 text-xs font-bold rounded-lg border border-emerald-400 bg-emerald-50 text-emerald-900 text-center';
        if (uploadBox) uploadBox.classList.remove('hidden');
      } else if (mode === 'pen') {
        if (btnPen) btnPen.className = 'p-2 text-xs font-bold rounded-lg border border-emerald-400 bg-emerald-50 text-emerald-900 text-center';
        if (uploadBox) uploadBox.classList.add('hidden');
      } else {
        if (btnCursive) btnCursive.className = 'p-2 text-xs font-bold rounded-lg border border-emerald-400 bg-emerald-50 text-emerald-900 text-center';
        if (uploadBox) uploadBox.classList.add('hidden');
      }
      updateRent();
    }

    // Signature image file upload
    const sigFileInput = document.getElementById('sig-file');
    if (sigFileInput) {
      sigFileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = function(evt) {
            uploadedSigData = evt.target.result;
            const btnDel = document.getElementById('btn-del-sig');
            if (btnDel) btnDel.classList.remove('hidden');
            updateRent();
          };
          reader.readAsDataURL(file);
        }
      });
    }

    const btnDelSig = document.getElementById('btn-del-sig');
    if (btnDelSig) {
      btnDelSig.addEventListener('click', function() {
        uploadedSigData = null;
        if (sigFileInput) sigFileInput.value = '';
        this.classList.add('hidden');
        updateRent();
      });
    }

    function updateRent() {
      const tenant = document.getElementById('tenant-name').value.trim() || 'Amit Kumar';
      const landlord = document.getElementById('landlord-name').value.trim() || 'Suresh Chandra Verma';
      const pan = document.getElementById('landlord-pan').value.trim();
      const amtInput = document.getElementById('rent-amount').value;
      const amt = parseFloat(amtInput) || 0;
      const month = document.getElementById('rent-month').value.trim() || 'October 2026';
      const address = document.getElementById('rent-address').value.trim() || 'Flat 402, Green Valley Apartments, Indirapuram, Ghaziabad - 201014';
      const upi = document.getElementById('landlord-upi').value.trim() || 'sureshverma@upi';
      const status = document.getElementById('rent-status').value;

      document.getElementById('prev-tenant').innerText = tenant;

      // Optional Tenant Aadhaar
      const tAadhaar = (document.getElementById('tenant-aadhaar')?.value || '').trim();
      const tAadhaarWrap = document.getElementById('prev-tenant-aadhaar-wrap');
      if (tAadhaarWrap) {
        if (tAadhaar) {
          tAadhaarWrap.classList.remove('hidden');
          const elA = document.getElementById('prev-tenant-aadhaar');
          if (elA) elA.innerText = tAadhaar;
        } else {
          tAadhaarWrap.classList.add('hidden');
        }
      }

      // Optional Landlord Bank Details
      const rBName = (document.getElementById('landlord-bank-name')?.value || '').trim();
      const rBAcc = (document.getElementById('landlord-bank-acc')?.value || '').trim();
      const rBIfsc = (document.getElementById('landlord-bank-ifsc')?.value || '').trim();
      const rBankRow = document.getElementById('prev-rent-bank-row');
      if (rBankRow) {
        if (rBName || rBAcc || rBIfsc) {
          rBankRow.classList.remove('hidden');
          const wrapN = document.getElementById('prev-r-b-name-wrap');
          const wrapA = document.getElementById('prev-r-b-acc-wrap');
          const wrapI = document.getElementById('prev-r-b-ifsc-wrap');
          if (wrapN) wrapN.style.display = rBName ? 'inline' : 'none';
          if (wrapA) wrapA.style.display = rBAcc ? 'inline' : 'none';
          if (wrapI) wrapI.style.display = rBIfsc ? 'inline' : 'none';
          const elN = document.getElementById('prev-r-b-name');
          const elA = document.getElementById('prev-r-b-acc');
          const elI = document.getElementById('prev-r-b-ifsc');
          if (elN) elN.innerText = rBName;
          if (elA) elA.innerText = rBAcc;
          if (elI) elI.innerText = rBIfsc;
        } else {
          rBankRow.classList.add('hidden');
        }
      }

      document.getElementById('prev-landlord').innerText = landlord;

      const panRow = document.getElementById('prev-pan-row');
      if (pan) {
        panRow.style.display = 'block';
        document.getElementById('prev-pan').innerText = pan;
      } else {
        panRow.style.display = 'none';
      }

      document.getElementById('prev-amt-text').innerText = '₹' + amt.toLocaleString('en-IN', { minimumFractionDigits: 2 });
      const wordsEl = document.getElementById('prev-words-text');
      if (wordsEl) {
        wordsEl.innerText = 'Rupees ' + numberToWordsINR(amt) + ' Only';
      }
      document.getElementById('prev-month').innerText = month;
      document.getElementById('prev-address').innerText = address;
      document.getElementById('prev-upi-id').innerText = upi;
      const qrAmtEl = document.getElementById('prev-rent-qr-amt');
      if (qrAmtEl) {
        qrAmtEl.innerText = '₹' + amt.toLocaleString('en-IN', { minimumFractionDigits: 2 });
      }

      const now = new Date();
      document.getElementById('prev-date').innerText = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

      // Update status badges and stamps
      const statusBadge = document.getElementById('prev-rent-status-badge');
      const modeText = document.getElementById('prev-rent-mode-text');
      const qrBlock = document.getElementById('prev-rent-qr-block');

      if (status === 'cash') {
        if (statusBadge) {
          statusBadge.innerText = 'FULLY PAID (CASH)';
          statusBadge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
        }
        if (modeText) modeText.innerText = 'Cash';
        if (qrBlock) qrBlock.classList.add('opacity-40');
      } else if (status === 'online') {
        if (statusBadge) {
          statusBadge.innerText = 'FULLY PAID (UPI / BANK)';
          statusBadge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
        }
        if (modeText) modeText.innerText = 'UPI / NetBanking';
        if (qrBlock) qrBlock.classList.remove('opacity-40');
      } else {
        if (statusBadge) {
          statusBadge.innerText = 'DUE (PENDING)';
          statusBadge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-amber-700';
        }
        if (modeText) modeText.innerText = 'Awaiting Settlement';
        if (qrBlock) qrBlock.classList.remove('opacity-40');
      }

      // Stamp Handling:
      const stampBox = document.getElementById('prev-revenue-stamp-box');
      const digitalBadge = document.getElementById('prev-digital-stamp-badge');
      const stampCb = document.getElementById('enable-revenue-stamp');
      const showStamp = stampCb ? stampCb.checked : false;

      if (showStamp) {
        if (stampBox) stampBox.classList.remove('hidden');
        if (digitalBadge) digitalBadge.classList.add('hidden');
      } else {
        if (stampBox) stampBox.classList.add('hidden');
        if (digitalBadge) digitalBadge.classList.remove('hidden');
      }

      // Signature Handling:
      const sigText = document.getElementById('prev-landlord-sig');
      const sigImgBox = document.getElementById('prev-sig-img-container');
      const sigImg = document.getElementById('prev-sig-img');
      const sigBadge = document.getElementById('prev-sig-digital-badge');

      if (currentSigMode === 'upload' && uploadedSigData) {
        if (sigText) sigText.classList.add('hidden');
        if (sigImgBox) sigImgBox.classList.remove('hidden');
        if (sigImg) sigImg.src = uploadedSigData;
        if (sigBadge) sigBadge.classList.remove('hidden');
      } else if (currentSigMode === 'pen') {
        if (sigText) sigText.classList.add('hidden');
        if (sigImgBox) sigImgBox.classList.add('hidden');
        if (sigBadge) sigBadge.classList.add('hidden');
      } else {
        // Cursive font default
        if (sigText) {
          sigText.classList.remove('hidden');
          sigText.innerText = landlord;
        }
        if (sigImgBox) sigImgBox.classList.add('hidden');
        if (sigBadge) sigBadge.classList.remove('hidden');
      }

      // QR Code
      const qrBox = document.getElementById('rent-qr');
      if (qrBox) {
        qrBox.innerHTML = '';
        const enableQr = document.getElementById('enable-upi-qr').checked;
        if (!enableQr) {
          if (qrBlock) qrBlock.style.display = 'none';
        } else {
          if (qrBlock) qrBlock.style.display = 'flex';
          const receiverUpi = upi || 'landlord@upi';
          const upiUrl = `upi://pay?pa=${encodeURIComponent(receiverUpi)}&pn=${encodeURIComponent(landlord.substring(0,25))}&am=${amt}&cu=INR&tn=${encodeURIComponent('Rent ' + (month || 'HRA'))}`;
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
      }

      fitRentPreviewToScreen();
      if (window.lucide) lucide.createIcons();
      try { debounceSaveRentDraft(); } catch(e) {}
    }

    // Auto-Save Draft & Cross-Page Business Sync
    function saveRentDraft() {
      try {
        const draft = {
          tenant: document.getElementById('tenant-name')?.value || '',
          tenantAadhaar: document.getElementById('tenant-aadhaar')?.value || '',
          landlord: document.getElementById('landlord-name')?.value || '',
          pan: document.getElementById('landlord-pan')?.value || '',
          amt: document.getElementById('rent-amount')?.value || '',
          month: document.getElementById('rent-month')?.value || '',
          address: document.getElementById('rent-address')?.value || '',
          upi: document.getElementById('landlord-upi')?.value || '',
          bankName: document.getElementById('landlord-bank-name')?.value || '',
          bankAcc: document.getElementById('landlord-bank-acc')?.value || '',
          bankIfsc: document.getElementById('landlord-bank-ifsc')?.value || '',
          status: document.getElementById('rent-status')?.value || 'online'
        };
        localStorage.setItem('upibill_rent_draft_v1', JSON.stringify(draft));

        if (draft.upi || (draft.landlord && draft.landlord !== 'Suresh Chandra V.')) {
          let biz = {};
          try { biz = JSON.parse(localStorage.getItem('upibill_business_v3')) || {}; } catch(e){}
          if (draft.landlord && draft.landlord !== 'Suresh Chandra V.') biz.name = draft.landlord;
          if (draft.upi && !draft.upi.includes('demobank')) biz.upi = draft.upi;
          if (draft.pan && !draft.pan.includes('*****')) biz.pan = draft.pan;
          localStorage.setItem('upibill_business_v3', JSON.stringify(biz));
        }
      } catch(e) {}
    }

    let rentSaveTimer;
    function debounceSaveRentDraft() {
      clearTimeout(rentSaveTimer);
      rentSaveTimer = setTimeout(saveRentDraft, 400);
    }

    function loadRentDraft() {
      try {
        const raw = localStorage.getItem('upibill_rent_draft_v1');
        if (raw) {
          const d = JSON.parse(raw);
          if (d && (d.tenant || d.landlord || d.amt)) {
            if (d.tenant) document.getElementById('tenant-name').value = d.tenant;
            if (d.tenantAadhaar && document.getElementById('tenant-aadhaar')) document.getElementById('tenant-aadhaar').value = d.tenantAadhaar;
            if (d.landlord) document.getElementById('landlord-name').value = d.landlord;
            if (d.pan) document.getElementById('landlord-pan').value = d.pan;
            if (d.amt) document.getElementById('rent-amount').value = d.amt;
            if (d.month) document.getElementById('rent-month').value = d.month;
            if (d.address) document.getElementById('rent-address').value = d.address;
            if (d.upi) document.getElementById('landlord-upi').value = d.upi;
            if (d.bankName && document.getElementById('landlord-bank-name')) document.getElementById('landlord-bank-name').value = d.bankName;
            if (d.bankAcc && document.getElementById('landlord-bank-acc')) document.getElementById('landlord-bank-acc').value = d.bankAcc;
            if (d.bankIfsc && document.getElementById('landlord-bank-ifsc')) document.getElementById('landlord-bank-ifsc').value = d.bankIfsc;
            if (d.status) setRentStatus(d.status);
            updateRent();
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
          if (biz.name && document.getElementById('landlord-name')) { document.getElementById('landlord-name').value = biz.name; loadedAny = true; }
          if (biz.upi && document.getElementById('landlord-upi')) { document.getElementById('landlord-upi').value = biz.upi; loadedAny = true; }
          if (biz.address && document.getElementById('rent-address')) { document.getElementById('rent-address').value = biz.address; loadedAny = true; }
          if (loadedAny) {
            updateRent();
            return true;
          }
        }
      } catch(e) {}
      return false;
    }

    function clearRentForm() {
      document.getElementById('tenant-name').value = '';
      if (document.getElementById('tenant-aadhaar')) document.getElementById('tenant-aadhaar').value = '';
      document.getElementById('landlord-name').value = '';
      document.getElementById('landlord-pan').value = '';
      document.getElementById('rent-amount').value = '';
      document.getElementById('rent-month').value = '';
      document.getElementById('rent-address').value = '';
      document.getElementById('landlord-upi').value = '';
      if (document.getElementById('landlord-bank-name')) document.getElementById('landlord-bank-name').value = '';
      if (document.getElementById('landlord-bank-acc')) document.getElementById('landlord-bank-acc').value = '';
      if (document.getElementById('landlord-bank-ifsc')) document.getElementById('landlord-bank-ifsc').value = '';
      try { localStorage.removeItem('upibill_rent_draft_v1'); } catch(e){}
      updateRent();
    }
    document.querySelectorAll('.editable-field').forEach(el => {
      el.addEventListener('blur', function() {
        const bindId = this.getAttribute('data-bind');
        if (bindId) {
          const formEl = document.getElementById(bindId);
          if (formEl) {
            let val = this.innerText.trim();
            if (bindId === 'rent-amount') {
              val = val.replace(/[^0-9.]/g, '');
            }
            formEl.value = val;
            updateRent();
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

    document.querySelectorAll('#col-form input').forEach(i => i.addEventListener('input', updateRent));
    const revenueStampCb = document.getElementById('enable-revenue-stamp');
    if (revenueStampCb) revenueStampCb.addEventListener('change', updateRent);

    // UPI QR Toggle
    const upiQrCb = document.getElementById('enable-upi-qr');
    if (upiQrCb) {
      upiQrCb.addEventListener('change', function(e) {
        const qrBlock = document.getElementById('prev-rent-qr-block');
        const badge = document.getElementById('rent-qr-toggle-badge');
        const inputGroup = document.getElementById('rent-upi-input-group');
        if (e.target.checked) {
          if (badge) { badge.innerText = 'Active'; badge.className = 'text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded'; }
          if (inputGroup) inputGroup.classList.remove('opacity-40');
        } else {
          if (badge) { badge.innerText = 'Disabled'; badge.className = 'text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded'; }
          if (inputGroup) inputGroup.classList.add('opacity-40');
        }
        updateRent();
      });
    }

    function loadRentSampleData() {
      document.getElementById('tenant-name').value = 'Amit K.';
      document.getElementById('landlord-name').value = 'Suresh Chandra V.';
      document.getElementById('landlord-pan').value = 'ABCDE****F';
      document.getElementById('rent-amount').value = '18000';
      document.getElementById('rent-month').value = 'October 2026';
      document.getElementById('rent-address').value = 'Flat ***, Green Valley Apartments, Indirapuram, Ghaziabad - 201014';
      document.getElementById('landlord-upi').value = 'sureshverma@demobank';
      setRentStatus('online');
      setSignatureMode('cursive');
    }


    // Helper to generate combined filename: Shopkeeper_Customer_InvNo_UPIBillMaker
    function getRentCombinedFilename(ext = 'pdf') {
      const cleanPart = (str, fallback = '') => {
        if (!str) return fallback;
        const cleaned = str.trim()
          .replace(/[^\w\d\s-]/gi, '')
          .replace(/[\s-]+/g, '_')
          .replace(/^_+|_+$/g, '');
        return cleaned || fallback;
      };

      const shop = cleanPart(document.getElementById('landlord-name')?.value || document.getElementById('prev-landlord')?.innerText, 'Landlord');
      const customer = cleanPart(document.getElementById('tenant-name')?.value || document.getElementById('prev-tenant')?.innerText, 'Tenant');
      const month = cleanPart(document.getElementById('rent-month')?.value || document.getElementById('prev-month')?.innerText, 'Rent');

      const base = `${shop}_${customer}_${month}_UPIBillMaker`;
      return ext ? `${base}.${ext.replace(/^\./, '')}` : base;
    }

    async function renderRentCanvas() {
      const card = document.getElementById('rent-receipt-preview');
      if (!card) throw new Error('Rent receipt container not found');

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
            const clonedCard = clonedDoc.getElementById('rent-receipt-preview');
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
            const origQr = document.getElementById('rent-qr');
            const cloneQr = clonedDoc.getElementById('rent-qr');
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

    async function getRentPNGBlob() {
      const canvas = await renderRentCanvas();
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

    async function getRentPDFBlob() {
      const canvas = await renderRentCanvas();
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
        const blob = await getRentPDFBlob();
        const filename = getRentCombinedFilename('pdf');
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

        showDownloadToast('Rent Receipt PDF downloaded successfully!');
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
        const blob = await getRentPNGBlob();
        const filename = getRentCombinedFilename('png');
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

        showDownloadToast('Rent Receipt PNG downloaded successfully!');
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

    function openRentShareModal() {
      const shop = document.getElementById('landlord-name')?.value || document.getElementById('prev-landlord')?.innerText || 'Landlord';
      const tenant = document.getElementById('tenant-name')?.value || document.getElementById('prev-tenant')?.innerText || 'Tenant';
      const month = document.getElementById('rent-month')?.value || document.getElementById('prev-month')?.innerText || 'Month';
      const amount = document.getElementById('rent-amount')?.value || document.getElementById('prev-rent-amt')?.innerText || '₹0.00';
      const upi = document.getElementById('landlord-upi')?.value || document.getElementById('prev-landlord-upi')?.innerText || '';
      const address = document.getElementById('rent-address')?.value || document.getElementById('prev-address')?.innerText || '';
      const pan = document.getElementById('landlord-pan')?.value || '';
      const status = document.getElementById('rent-status')?.value || 'paid';

      let message = `*HOUSE RENT RECEIPT (HRA PROOF)*\n` +
        `*Landlord:* ${shop}\n` +
        (pan ? `*Landlord PAN:* ${pan}\n` : '') +
        `*Tenant:* ${tenant}\n` +
        `*Rental Month:* ${month}\n` +
        `*Rent Amount:* ₹${amount}\n` +
        (address ? `*Property:* ${address}\n` : '') +
        `*Payment Status:* ${status === 'online' || status === 'paid' ? 'PAID / SETTLED' : 'DUE / PENDING'}\n\n`;

      if (status !== 'online' && status !== 'paid' && upi) {
        const amtClean = String(amount).replace(/[^0-9.]/g, '');
        const upiLink = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(shop)}&am=${encodeURIComponent(amtClean)}&cu=INR&tn=${encodeURIComponent('Rent ' + month)}`;
        message += `*Pay Rent via UPI (Pre-filled):*\n` +
          `${upiLink}\n\n` +
          `Or scan the QR code on your rent receipt. Payee UPI ID: *${upi}*\n`;
      } else {
        message += `Rent payment received with thanks. Valid for HRA tax exemption proof.\n`;
      }

      message += `_Generated via upibillmaker.com_`;

      if (window.openBillShareModal) {
        window.openBillShareModal({
          title: `Rent Receipt (${month})`,
          filename: getRentCombinedFilename('pdf').replace(/\.pdf$/i, ''),
          customerPhone: '',
          text: message,
          onGetPNGBlob: getRentPNGBlob,
          onGetPDFBlob: getRentPDFBlob,
          onDownloadPNG: downloadAsPNG,
          onDownloadPDF: downloadAsPDF,
          onPrint: printRentReceipt
        });
      }
    }
    window.openRentShareModal = openRentShareModal;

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

    document.querySelectorAll('input').forEach(i => i.addEventListener('input', updateRent));
    // Responsive Mobile Fit to Screen for Rent Receipt Preview
    let isRentFitToScreen = true;

    let isRentPrintingActive = false;

    // Clean Reset Preview Scale Before Printing
    function resetRentPreviewScaleForPrint() {
      const container = document.getElementById('rent-receipt-preview');
      const viewport = document.getElementById('rent-preview-viewport');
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

    function restoreRentScaleAfterPrint() {
      isRentPrintingActive = false;
      const container = document.getElementById('rent-receipt-preview');
      if (container) {
        container.style.removeProperty('transition');
        container.style.removeProperty('-webkit-transition');
      }
      fitRentPreviewToScreen();
    }

    window.addEventListener('beforeprint', () => {
      isRentPrintingActive = true;
      resetRentPreviewScaleForPrint();
    });
    window.addEventListener('afterprint', () => {
      setTimeout(() => {
        restoreRentScaleAfterPrint();
      }, 300);
    });

    // High Reliability Rent Receipt Print Invocation
    function printRentReceipt() {
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      const colPreview = document.getElementById('col-preview');
      if (colPreview) colPreview.classList.remove('hidden');

      isRentPrintingActive = true;
      window.scrollTo(0, 0);
      resetRentPreviewScaleForPrint();

      // Set document.title to combined filename so browser "Save as PDF" defaults to it
      const originalTitle = document.title;
      document.title = getRentCombinedFilename('');

      const restoreHandler = () => {
        window.removeEventListener('focus', restoreHandler);
        window.removeEventListener('touchstart', restoreHandler);
        window.removeEventListener('pointerdown', restoreHandler);
        document.title = originalTitle;
        setTimeout(() => {
          restoreRentScaleAfterPrint();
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

    function fitRentPreviewToScreen() {
      if (isRentPrintingActive || (window.matchMedia && window.matchMedia('print').matches)) {
        return;
      }
      const container = document.getElementById('rent-receipt-preview');
      const viewport = document.getElementById('rent-preview-viewport');
      if (!container || !viewport) return;

      const cs = window.getComputedStyle(viewport);
      const padLeft = parseFloat(cs.paddingLeft) || 12;
      const padRight = parseFloat(cs.paddingRight) || 12;
      const padTop = parseFloat(cs.paddingTop) || 12;
      const padBottom = parseFloat(cs.paddingBottom) || 12;
      const padX = padLeft + padRight;
      const padY = padTop + padBottom;

      const baseWidth = 680;
      const clientWidth = viewport.clientWidth || window.innerWidth;
      const availableWidth = Math.max(260, clientWidth - padX);

      if (availableWidth < baseWidth && isRentFitToScreen) {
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
        container.style.width = '100%';
        container.style.minWidth = 'auto';
        container.style.transform = 'none';
        viewport.style.height = 'auto';
      }
    }

    // Dynamic Direction for Floating Button (View Bill vs Edit Form)
    function updateRentFloatingBtnState() {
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

    window.addEventListener('resize', fitRentPreviewToScreen);
    window.addEventListener('scroll', updateRentFloatingBtnState, { passive: true });

    function escapeHTML(str) {
      return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]);
    }

    // 1-Click Quick Preset Rent & Custom Presets Manager
    const defaultQuickRentPresets = [
      { label: '1 BHK', amount: 8000 },
      { label: '1.5 BHK', amount: 12000 },
      { label: '2 BHK', amount: 18000 },
      { label: '3 BHK', amount: 25000 },
      { label: 'Penthouse', amount: 35000 }
    ];

    function getActiveQuickRentPresets() {
      try {
        const saved = localStorage.getItem('upibill_custom_quick_rent_presets');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch(e) {}
      return defaultQuickRentPresets;
    }

    function renderQuickRentChips() {
      const container = document.getElementById('quick-rent-chips-container');
      if (!container) return;
      const presets = getActiveQuickRentPresets();
      container.innerHTML = '';
      presets.forEach(p => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-[11px] bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 px-2.5 py-1 rounded-full font-medium transition cursor-pointer shadow-sm hover:scale-[1.02] flex items-center gap-1 active:scale-95';
        btn.innerHTML = `<span class="text-emerald-700 font-bold">+</span> <span>₹${Number(p.amount).toLocaleString('en-IN')}</span> <span class="text-slate-500 font-normal">(${escapeHTML(p.label)})</span>`;
        btn.onclick = () => quickSetRent(p.amount);
        container.appendChild(btn);
      });

      // Edit / Customize Action Button
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'text-[10px] font-bold text-emerald-800 hover:text-emerald-950 bg-emerald-100 hover:bg-emerald-200 border border-dashed border-emerald-400 px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer';
      editBtn.innerHTML = `<i data-lucide="edit-3" class="w-3 h-3 text-emerald-700"></i> <span>Edit / Add Presets ⚙️</span>`;
      editBtn.onclick = () => openQuickRentModal();
      container.appendChild(editBtn);

      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function quickSetRent(amount) {
      const amtInput = document.getElementById('rent-amount');
      if (amtInput) {
        amtInput.value = amount;
        updateRent();
        showDownloadToast(`Rent set to ₹${Number(amount).toLocaleString('en-IN')}`);
      }
    }

    // Modal Operations for Custom Quick Rent Presets
    function openQuickRentModal() {
      const modal = document.getElementById('quick-rent-modal');
      const list = document.getElementById('quick-rent-editor-list');
      if (!modal || !list) return;

      const presets = getActiveQuickRentPresets();
      list.innerHTML = '';
      presets.forEach(p => {
        renderQuickRentEditorRow(p.label, p.amount);
      });
      if (presets.length === 0) {
        addEmptyQuickRentRow();
      }
      modal.classList.remove('hidden');
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function closeQuickRentModal() {
      const modal = document.getElementById('quick-rent-modal');
      if (modal) modal.classList.add('hidden');
    }

    function renderQuickRentEditorRow(label = '', amount = '') {
      const list = document.getElementById('quick-rent-editor-list');
      if (!list) return;
      const div = document.createElement('div');
      div.className = 'quick-rent-row flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200';
      div.innerHTML = `
        <div class="flex-1 min-w-0">
          <input type="text" class="qr-label w-full text-xs px-2.5 py-1.5 bg-white rounded border border-slate-300 focus:ring-2 focus:ring-emerald-500 font-medium" placeholder="Preset Label (e.g. 2 BHK, Office Space)" value="${escapeHTML(label)}">
        </div>
        <div class="w-28 shrink-0">
          <div class="relative">
            <span class="absolute left-2 top-1.5 text-xs text-slate-400 font-bold">₹</span>
            <input type="number" step="any" min="0" class="qr-amount w-full text-xs pl-5 pr-2 py-1.5 bg-white rounded border border-slate-300 font-mono font-bold text-slate-800 focus:ring-2 focus:ring-emerald-500" placeholder="0" value="${amount !== '' ? amount : ''}">
          </div>
        </div>
        <button type="button" onclick="this.closest('.quick-rent-row').remove()" class="text-slate-400 hover:text-rose-600 p-1.5 rounded hover:bg-rose-50 transition-colors cursor-pointer shrink-0" title="Delete">
          <i data-lucide="trash-2" class="w-4 h-4 text-rose-500"></i>
        </button>
      `;
      list.appendChild(div);
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function addEmptyQuickRentRow() {
      renderQuickRentEditorRow('', '');
      const list = document.getElementById('quick-rent-editor-list');
      if (list && list.lastElementChild) {
        const inp = list.lastElementChild.querySelector('.qr-label');
        if (inp) inp.focus();
      }
    }

    function saveCustomQuickRentPresets() {
      const rows = document.querySelectorAll('.quick-rent-row');
      const presets = [];
      rows.forEach(r => {
        const label = r.querySelector('.qr-label')?.value.trim();
        const amount = parseFloat(r.querySelector('.qr-amount')?.value) || 0;
        if (label && amount > 0) {
          presets.push({ label, amount });
        }
      });

      if (presets.length === 0) {
        alert('Please add at least 1 valid preset with label and amount, or click Reset Defaults.');
        return;
      }

      try {
        localStorage.setItem('upibill_custom_quick_rent_presets', JSON.stringify(presets));
      } catch(e) {}

      renderQuickRentChips();
      closeQuickRentModal();
      showDownloadToast('Rent presets saved! 1-Tap buttons updated.');
    }

    function resetQuickRentToDefault() {
      if (confirm('Reset rent presets to standard defaults?')) {
        try {
          localStorage.removeItem('upibill_custom_quick_rent_presets');
        } catch(e) {}
        renderQuickRentChips();
        openQuickRentModal();
        showDownloadToast('Reset to standard rent presets.');
      }
    }

    // Rent Section Customization State
    const rentSectionVisibility = {
      'sec-pan': true,
      'sec-address': true,
      'sec-words': true,
      'sec-stamp': true,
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
      rentSectionVisibility[sectionKey] = isVisible;
      const chk = document.getElementById(`chk-${sectionKey}`);
      if (chk) chk.checked = isVisible;
      applyRentSectionVisibility();
    }

    function hideBillSection(sectionKey) {
      toggleBillSection(sectionKey, false);
      const label = sectionKey.replace('sec-', '').replace('-', ' ');
      showDownloadToast(`Hidden "${label}" - Use 'Customize Receipt' to restore`);
    }

    function applyRentSectionVisibility() {
      const preview = document.getElementById('rent-receipt-preview');
      if (!preview) return;

      preview.classList.toggle('hide-sec-pan', !rentSectionVisibility['sec-pan']);
      preview.classList.toggle('hide-sec-address', !rentSectionVisibility['sec-address']);
      preview.classList.toggle('hide-sec-words', !rentSectionVisibility['sec-words']);
      preview.classList.toggle('hide-sec-stamp', !rentSectionVisibility['sec-stamp']);
      preview.classList.toggle('hide-sec-qr', !rentSectionVisibility['sec-qr']);
      preview.classList.toggle('hide-sec-sig', !rentSectionVisibility['sec-sig']);
      preview.classList.toggle('hide-sec-status', !rentSectionVisibility['sec-status']);
    }

    function resetSectionVisibility() {
      Object.keys(rentSectionVisibility).forEach(k => {
        rentSectionVisibility[k] = true;
        const chk = document.getElementById(`chk-${k}`);
        if (chk) chk.checked = true;
      });
      applyRentSectionVisibility();
      showDownloadToast('All receipt sections restored');
    }

    function initSectionVisibility() {
      applyRentSectionVisibility();
    }

    function initRentApp() {
      try {
        if (window.lucide && typeof lucide.createIcons === 'function') {
          lucide.createIcons();
        }
      } catch(e) {}
      try {
        const savedFmt = localStorage.getItem('upibill_rent_format') || 'hra';
        setRentFormat(savedFmt);
        const savedThm = localStorage.getItem('upibill_rent_theme') || 'emerald';
        setRentTheme(savedThm);
      } catch(e) {}
      try {
        const hasDraft = loadRentDraft();
        if (!hasDraft) {
          loadRentSampleData();
        }
      } catch(e) {
        try { loadRentSampleData(); } catch(err) {}
      }
      try { renderQuickRentChips(); } catch(e) {}
      try { initSectionVisibility(); } catch(e) {}
      try { fitRentPreviewToScreen(); } catch(e) {}
      try { updateRentFloatingBtnState(); } catch(e) {}

      window.addEventListener('beforeunload', () => {
        try { saveRentDraft(); } catch(e) {}
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initRentApp);
    } else {
      initRentApp();
    }
