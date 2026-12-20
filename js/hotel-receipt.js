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
      const cinInp = document.getElementById('hotel-checkin');
      if (cinInp && !cinInp.value) cinInp.value = `${yr}-${mo}-${da}`;
    } catch(e) {}

    let currentHotelStatus = 'pending';
    let currentHotelFormat = 'resort';
    let currentHotelTheme = 'heritage';

    function setHotelFormat(fmt) {
      currentHotelFormat = fmt;
      localStorage.setItem('upibill_hotel_format', fmt);
      const card = document.getElementById('hotel-bill-preview');
      if (card) {
        card.classList.remove('format-resort', 'format-homestay', 'format-express');
        card.classList.add('format-' + fmt);
      }
      ['resort', 'homestay', 'express'].forEach(f => {
        const btn = document.getElementById('btn-fmt-' + f);
        if (btn) {
          if (f === fmt) {
            btn.className = 'px-2.5 py-1 rounded-md transition-all bg-white text-slate-900 shadow-sm font-bold';
          } else {
            btn.className = 'px-2.5 py-1 rounded-md transition-all text-slate-600 hover:text-slate-900 font-semibold';
          }
        }
      });
      const badgeText = document.getElementById('prev-h-badge-title');
      const sacSub = document.getElementById('prev-h-sac-sub');
      if (badgeText) {
        if (fmt === 'homestay') {
          badgeText.innerText = 'BOUTIQUE HOMESTAY RECEIPT';
          if (sacSub) sacSub.innerText = '(Boutique Homestay & Guest House Stay Voucher • SAC 9963)';
        } else if (fmt === 'express') {
          badgeText.innerText = 'EXPRESS CHECKOUT TAX INVOICE';
          if (sacSub) sacSub.innerText = '(Corporate Travel & Room Tariff Invoice • SAC 9963)';
        } else {
          badgeText.innerText = 'HOTEL GUEST FOLIO & TAX INVOICE';
          if (sacSub) sacSub.innerText = '(SAC Code: 9963 – Hotel & Accommodation Services under GST)';
        }
      }
      fitHotelPreviewToScreen();
    }

    function setHotelTheme(thm) {
      currentHotelTheme = thm;
      localStorage.setItem('upibill_hotel_theme', thm);
      const card = document.getElementById('hotel-bill-preview');
      if (card) {
        card.classList.remove('theme-heritage', 'theme-slate', 'theme-emerald', 'theme-mono');
        card.classList.add('theme-' + thm);
      }
      ['heritage', 'slate', 'emerald', 'mono'].forEach(t => {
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

    function formatINR(val) {
      const num = parseFloat(val) || 0;
      return num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function numberToWordsINR(num) {
      if (isNaN(num) || num <= 0) return 'Zero Rupees';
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
      return str.trim() + ' Rupees';
    }

    function setHotelStatus(status) {
      currentHotelStatus = status;
      const hiddenInput = document.getElementById('hotel-status');
      if (hiddenInput) hiddenInput.value = status;
      const btnPending = document.getElementById('btn-hotel-status-pending');
      const btnCash = document.getElementById('btn-hotel-status-cash');
      const btnOnline = document.getElementById('btn-hotel-status-online');
      const badge = document.getElementById('prev-hotel-status-badge');
      const qrBlock = document.getElementById('prev-hotel-qr-block');

      [btnPending, btnCash, btnOnline].forEach(b => {
        if (b) b.className = 'px-2 py-0.5 text-xs font-medium rounded text-slate-700 hover:text-slate-900';
      });

      if (status === 'cash') {
        if (btnCash) btnCash.className = 'px-2 py-0.5 text-xs font-bold rounded bg-indigo-600 text-white';
        if (badge) {
          badge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
          badge.innerText = 'PAID (CASH)';
        }
        if (qrBlock) qrBlock.classList.add('opacity-40');
      } else if (status === 'online') {
        if (btnOnline) btnOnline.className = 'px-2 py-0.5 text-xs font-bold rounded bg-indigo-600 text-white';
        if (badge) {
          badge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
          badge.innerText = 'PAID (ONLINE/UPI)';
        }
        if (qrBlock) qrBlock.classList.remove('opacity-40');
      } else {
        if (btnPending) btnPending.className = 'px-2 py-0.5 text-xs font-bold rounded bg-amber-500 text-white';
        if (badge) {
          badge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-amber-700';
          badge.innerText = 'DUE (PENDING)';
        }
        if (qrBlock) qrBlock.classList.remove('opacity-40');
      }
    }

    function toggleHotelStatus() {
      if (currentHotelStatus === 'pending') setHotelStatus('cash');
      else if (currentHotelStatus === 'cash') setHotelStatus('online');
      else setHotelStatus('pending');
    }

    function updateHotelBill() {
      const hName = document.getElementById('hotel-name').value.trim();
      const hPhone = document.getElementById('hotel-phone').value.trim();
      const hGstin = document.getElementById('hotel-gstin').value.trim();
      const hAddress = document.getElementById('hotel-address').value.trim();
      const hUpi = document.getElementById('hotel-upi').value.trim();

      const gName = document.getElementById('guest-name').value.trim();
      const gPhone = document.getElementById('guest-phone').value.trim();
      const rNo = document.getElementById('room-no').value.trim();
      const gId = document.getElementById('guest-id').value.trim();
      const checkin = document.getElementById('checkin-date').value.trim();
      const checkout = document.getElementById('checkout-date').value.trim();

      document.getElementById('prev-h-name').innerText = hName || 'The Grand Heritage Resort & Spa';
      document.getElementById('prev-h-address').innerText = hAddress || 'Hotel Location / City';
      document.getElementById('prev-h-upi').innerText = hUpi || 'yourhotel@upi';

      const phoneWrap = document.getElementById('prev-h-phone-wrap');
      const gstWrap = document.getElementById('prev-h-gst-wrap');
      const phoneGstRow = document.getElementById('prev-h-phone-gst-row');

      if (hPhone) {
        phoneWrap.style.display = 'inline';
        document.getElementById('prev-h-phone').innerText = hPhone;
      } else {
        phoneWrap.style.display = 'none';
      }

      if (hGstin) {
        gstWrap.style.display = 'inline';
        document.getElementById('prev-h-gstin').innerText = hGstin;
      } else {
        gstWrap.style.display = 'none';
      }

      if (!hPhone && !hGstin) {
        phoneGstRow.style.display = 'none';
      } else {
        phoneGstRow.style.display = 'block';
      }

      document.getElementById('prev-g-name').innerText = gName || 'Guest Name';
      document.getElementById('prev-g-phone').innerText = gPhone;
      document.getElementById('prev-g-id').innerText = gId;

      // Optional Guest Aadhaar
      const gAadhaar = (document.getElementById('guest-aadhaar')?.value || '').trim();
      const gAadhaarRow = document.getElementById('prev-g-aadhaar-row');
      if (gAadhaarRow) {
        if (gAadhaar) {
          gAadhaarRow.classList.remove('hidden');
          const elVal = document.getElementById('prev-g-aadhaar-val');
          if (elVal) elVal.innerText = gAadhaar;
        } else {
          gAadhaarRow.classList.add('hidden');
        }
      }

      // Optional Hotel Bank Details
      const hBName = (document.getElementById('hotel-bank-name')?.value || '').trim();
      const hBAcc = (document.getElementById('hotel-bank-acc')?.value || '').trim();
      const hBIfsc = (document.getElementById('hotel-bank-ifsc')?.value || '').trim();
      const hBankRow = document.getElementById('prev-hotel-bank-row');
      if (hBankRow) {
        if (hBName || hBAcc || hBIfsc) {
          hBankRow.classList.remove('hidden');
          const wrapN = document.getElementById('prev-h-b-name-wrap');
          const wrapA = document.getElementById('prev-h-b-acc-wrap');
          const wrapI = document.getElementById('prev-h-b-ifsc-wrap');
          if (wrapN) wrapN.style.display = hBName ? 'inline' : 'none';
          if (wrapA) wrapA.style.display = hBAcc ? 'inline' : 'none';
          if (wrapI) wrapI.style.display = hBIfsc ? 'inline' : 'none';
          const elN = document.getElementById('prev-h-b-name');
          const elA = document.getElementById('prev-h-b-acc');
          const elI = document.getElementById('prev-h-b-ifsc');
          if (elN) elN.innerText = hBName;
          if (elA) elA.innerText = hBAcc;
          if (elI) elI.innerText = hBIfsc;
        } else {
          hBankRow.classList.add('hidden');
        }
      }

      document.getElementById('prev-r-no').innerText = rNo || 'Room No / Suite';
      document.getElementById('prev-checkin').innerText = checkin || 'Check-in Time';
      document.getElementById('prev-checkout').innerText = checkout || 'Check-out Time';

      // Rows
      const rows = document.querySelectorAll('.h-row');
      let subtotal = 0;
      const body = document.getElementById('prev-h-items-body');
      body.innerHTML = '';

      rows.forEach((r, idx) => {
        const desc = r.querySelector('.h-desc').value.trim() || `Service / Room Item ${idx + 1}`;
        const qty = parseFloat(r.querySelector('.h-qty').value) || 1;
        const price = parseFloat(r.querySelector('.h-price').value) || 0;
        const amt = qty * price;
        subtotal += amt;

        const tr = document.createElement('tr');
        tr.className = idx % 2 === 1 ? 'bg-slate-50' : 'bg-white';
        tr.innerHTML = `
          <td class="col-sno py-1.5 px-2.5 border border-slate-700 text-center font-mono">${idx + 1}</td>
          <td class="col-desc py-1.5 px-2.5 border border-slate-700 font-medium text-slate-900">${desc}</td>
          <td class="col-sac py-1.5 px-2.5 border border-slate-700 text-center font-mono text-slate-600">9963</td>
          <td class="col-qty py-1.5 px-2.5 border border-slate-700 text-center">${qty}</td>
          <td class="col-rate py-1.5 px-2.5 border border-slate-700 text-right font-mono text-slate-700">₹${formatINR(price)}</td>
          <td class="col-amt py-1.5 px-2.5 border border-slate-700 text-right font-mono font-bold text-slate-900">₹${formatINR(amt)}</td>
        `;
        body.appendChild(tr);
      });

      const disc = parseFloat(document.getElementById('hotel-discount').value) || 0;
      const discRow = document.getElementById('prev-h-discount-row');
      if (disc > 0) {
        discRow.classList.remove('hidden');
        const prevDisc = document.getElementById('prev-h-discount');
        if (prevDisc) {
          const v = '-₹' + disc.toLocaleString('en-IN', { minimumFractionDigits: 2 });
          prevDisc.textContent = v;
          prevDisc.innerText = v;
        }
      } else {
        discRow.classList.add('hidden');
      }

      const taxRate = parseFloat(document.getElementById('hotel-gst-rate').value) || 0;
      const taxable = Math.max(0, subtotal - disc);
      const taxAmt = (taxable * taxRate) / 100;
      const grandTotal = Math.round((taxable + taxAmt) * 100) / 100;

      const subtotalEl = document.getElementById('prev-h-subtotal');
      if (subtotalEl) {
        const v = '₹' + subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 });
        subtotalEl.textContent = v;
        subtotalEl.innerText = v;
      }
      const taxLabelEl = document.getElementById('prev-h-tax-label');
      if (taxLabelEl) {
        taxLabelEl.textContent = `GST (${taxRate}%):`;
        taxLabelEl.innerText = `GST (${taxRate}%):`;
      }
      const taxEl = document.getElementById('prev-h-tax');
      if (taxEl) {
        const v = '₹' + taxAmt.toLocaleString('en-IN', { minimumFractionDigits: 2 });
        taxEl.textContent = v;
        taxEl.innerText = v;
      }
      const totalEl = document.getElementById('prev-h-total');
      if (totalEl) {
        const v = '₹' + grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 });
        totalEl.textContent = v;
        totalEl.innerText = v;
      }
      const qrAmtEl = document.getElementById('prev-h-qr-amt');
      if (qrAmtEl) {
        const v = '₹' + grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 });
        qrAmtEl.textContent = v;
        qrAmtEl.innerText = v;
      }

      const wordsEl = document.getElementById('prev-h-words');
      if (wordsEl) {
        const words = 'INR ' + numberToWordsINR(grandTotal) + ' Only';
        wordsEl.textContent = words;
        wordsEl.innerText = words;
      }

      // QR Code
      const qrBox = document.getElementById('hotel-qr');
      qrBox.innerHTML = '';
      const enableQr = document.getElementById('enable-upi-qr').checked;
      const qrBlock = document.getElementById('prev-hotel-qr-block');
      if (!enableQr) {
        if (qrBlock) qrBlock.style.display = 'none';
      } else {
        if (qrBlock) qrBlock.style.display = 'flex';
        const receiverUpi = hUpi || 'yourhotel@upi';
        const upiUrl = `upi://pay?pa=${encodeURIComponent(receiverUpi)}&pn=${encodeURIComponent((hName || 'Hotel').substring(0, 25))}&am=${grandTotal.toFixed(2)}&cu=INR&tn=${encodeURIComponent('Hotel Bill ' + (rNo || 'Stay'))}`;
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
      fitHotelPreviewToScreen();
      try { debounceSaveHotelDraft(); } catch(e) {}
    }

    // Two-Way Live WYSIWYG Editing Sync
    document.querySelectorAll('.editable-field').forEach(el => {
      el.addEventListener('blur', function() {
        const bindId = this.getAttribute('data-bind');
        if (bindId) {
          const formEl = document.getElementById(bindId);
          if (formEl) {
            formEl.value = this.innerText.trim();
            updateHotelBill();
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

    // Add Row
    document.getElementById('btn-add-hotel-item').addEventListener('click', () => {
      const c = document.getElementById('hotel-items-box');
      const div = document.createElement('div');
      div.className = 'h-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center';
      div.innerHTML = `
        <div class="sm:col-span-7 flex items-center gap-1.5">
          <div class="flex-1 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Service / Room</label>
            <input type="text" class="h-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-indigo-500" placeholder="Service / Room (e.g. Deluxe Room Tariff)">
          </div>
          <button type="button" class="sm:hidden btn-del-hotel text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
        </div>
        <div class="grid grid-cols-2 gap-2 sm:contents">
          <div class="sm:col-span-2 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nights/Qty</label>
            <input type="number" class="h-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" placeholder="Qty" value="1">
          </div>
          <div class="sm:col-span-2 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Rate (₹)</label>
            <input type="number" step="0.5" class="h-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" placeholder="Rate ₹" value="0">
          </div>
        </div>
        <div class="hidden sm:block sm:col-span-1 text-center">
          <button type="button" class="btn-del-hotel text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
        </div>
      `;
      c.appendChild(div);
      attachHotelEvents(div);
      updateHotelBill();
    });

    function attachHotelEvents(row) {
      row.querySelectorAll('input').forEach(i => i.addEventListener('input', updateHotelBill));
      row.querySelector('.btn-del-hotel').addEventListener('click', () => {
        if (document.querySelectorAll('.h-row').length > 1) {
          row.remove();
          updateHotelBill();
        }
      });
    }

    document.querySelectorAll('.h-row').forEach(r => attachHotelEvents(r));
    document.querySelectorAll('input, select').forEach(i => i.addEventListener('input', updateHotelBill));

    // UPI QR Toggle
    const upiQrCb = document.getElementById('enable-upi-qr');
    if (upiQrCb) {
      upiQrCb.addEventListener('change', function(e) {
        const qrBlock = document.getElementById('prev-hotel-qr-block');
        const badge = document.getElementById('hotel-qr-toggle-badge');
        const inputGroup = document.getElementById('hotel-upi-input-group');
        if (e.target.checked) {
          if (badge) { badge.innerText = 'Active'; badge.className = 'text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded'; }
          if (inputGroup) inputGroup.classList.remove('opacity-40');
        } else {
          if (badge) { badge.innerText = 'Disabled'; badge.className = 'text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded'; }
          if (inputGroup) inputGroup.classList.add('opacity-40');
        }
        updateHotelBill();
      });
    }

    function loadHotelSampleData() {
      document.getElementById('hotel-name').value = 'The Grand Heritage Resort & Spa';
      document.getElementById('hotel-phone').value = '+91 98765 *****';
      document.getElementById('hotel-gstin').value = '08AABCH****C1ZK';
      document.getElementById('hotel-address').value = 'Near Mall Road, Civil Lines, Jaipur, Rajasthan';
      document.getElementById('hotel-upi').value = 'grandheritage@demobank';
      document.getElementById('guest-name').value = 'Vikramaditya R.';
      document.getElementById('guest-phone').value = '+91 99887 *****';
      document.getElementById('room-no').value = 'Room 304 (Deluxe Royal Suite)';
      document.getElementById('guest-id').value = '2 Adults (Aadhaar: ****8912)';
      document.getElementById('checkin-date').value = '12 Oct 2026, 01:00 PM';
      document.getElementById('checkout-date').value = '14 Oct 2026, 11:30 AM';
      document.getElementById('hotel-discount').value = '250';
      document.getElementById('hotel-gst-rate').value = '12';

      const c = document.getElementById('hotel-items-box');
      c.innerHTML = `
        <div class="h-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center">
          <div class="sm:col-span-7 flex items-center gap-1.5">
            <div class="flex-1 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Service / Room</label>
              <input type="text" class="h-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-indigo-500" value="Deluxe Suite Room Tariff (2 Nights)">
            </div>
            <button type="button" class="sm:hidden btn-del-hotel text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
          <div class="grid grid-cols-2 gap-2 sm:contents">
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nights/Qty</label>
              <input type="number" class="h-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" value="2">
            </div>
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Rate (₹)</label>
              <input type="number" step="0.5" class="h-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" value="3500">
            </div>
          </div>
          <div class="hidden sm:block sm:col-span-1 text-center">
            <button type="button" class="btn-del-hotel text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
        </div>
        <div class="h-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center">
          <div class="sm:col-span-7 flex items-center gap-1.5">
            <div class="flex-1 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Service / Room</label>
              <input type="text" class="h-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-indigo-500" value="Restaurant & Room Dining (Buffet + Lunch)">
            </div>
            <button type="button" class="sm:hidden btn-del-hotel text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
          <div class="grid grid-cols-2 gap-2 sm:contents">
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nights/Qty</label>
              <input type="number" class="h-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" value="1">
            </div>
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Rate (₹)</label>
              <input type="number" step="0.5" class="h-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" value="1450">
            </div>
          </div>
          <div class="hidden sm:block sm:col-span-1 text-center">
            <button type="button" class="btn-del-hotel text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
        </div>
      `;
      c.querySelectorAll('.h-row').forEach(r => attachHotelEvents(r));
      updateHotelBill();
    }

    function clearHotelForm() {
      document.getElementById('hotel-name').value = '';
      document.getElementById('hotel-phone').value = '';
      document.getElementById('hotel-gstin').value = '';
      document.getElementById('hotel-address').value = '';
      document.getElementById('hotel-upi').value = '';
      if (document.getElementById('hotel-bank-name')) document.getElementById('hotel-bank-name').value = '';
      if (document.getElementById('hotel-bank-acc')) document.getElementById('hotel-bank-acc').value = '';
      if (document.getElementById('hotel-bank-ifsc')) document.getElementById('hotel-bank-ifsc').value = '';
      document.getElementById('guest-name').value = '';
      document.getElementById('guest-phone').value = '';
      if (document.getElementById('guest-aadhaar')) document.getElementById('guest-aadhaar').value = '';
      document.getElementById('room-no').value = '';
      document.getElementById('guest-id').value = '';
      document.getElementById('checkin-date').value = '';
      document.getElementById('checkout-date').value = '';
      document.getElementById('hotel-discount').value = '';

      const c = document.getElementById('hotel-items-box');
      c.innerHTML = `
        <div class="h-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center">
          <div class="sm:col-span-7 flex items-center gap-1.5">
            <div class="flex-1 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Service / Room</label>
              <input type="text" class="h-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-indigo-500" placeholder="Service / Room (e.g. Deluxe Room Tariff)">
            </div>
            <button type="button" class="sm:hidden btn-del-hotel text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
          <div class="grid grid-cols-2 gap-2 sm:contents">
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nights/Qty</label>
              <input type="number" class="h-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" placeholder="Qty" value="1">
            </div>
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Rate (₹)</label>
              <input type="number" step="0.5" class="h-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" placeholder="Rate ₹">
            </div>
          </div>
          <div class="hidden sm:block sm:col-span-1 text-center">
            <button type="button" class="btn-del-hotel text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
        </div>
      `;
      c.querySelectorAll('.h-row').forEach(r => attachHotelEvents(r));
      try { localStorage.removeItem('upibill_hotel_draft_v1'); } catch(e){}
      updateHotelBill();
    }

    // Auto-Save Draft & Cross-Page Business Sync
    function saveHotelDraft() {
      try {
        const draft = {
          hotelName: document.getElementById('hotel-name')?.value || '',
          hotelPhone: document.getElementById('hotel-phone')?.value || '',
          hotelGstin: document.getElementById('hotel-gstin')?.value || '',
          hotelAddress: document.getElementById('hotel-address')?.value || '',
          hotelUpi: document.getElementById('hotel-upi')?.value || '',
          bankName: document.getElementById('hotel-bank-name')?.value || '',
          bankAcc: document.getElementById('hotel-bank-acc')?.value || '',
          bankIfsc: document.getElementById('hotel-bank-ifsc')?.value || '',
          guestName: document.getElementById('guest-name')?.value || '',
          guestPhone: document.getElementById('guest-phone')?.value || '',
          guestAadhaar: document.getElementById('guest-aadhaar')?.value || '',
          roomNo: document.getElementById('room-no')?.value || '',
          guestId: document.getElementById('guest-id')?.value || '',
          checkin: document.getElementById('checkin-date')?.value || '',
          checkout: document.getElementById('checkout-date')?.value || '',
          discount: document.getElementById('hotel-discount')?.value || '',
          taxRate: document.getElementById('hotel-gst-rate')?.value || '',
          items: []
        };
        document.querySelectorAll('#hotel-items-box .h-row').forEach(row => {
          draft.items.push({
            desc: row.querySelector('.h-desc')?.value || '',
            qty: row.querySelector('.h-qty')?.value || '',
            price: row.querySelector('.h-price')?.value || ''
          });
        });
        localStorage.setItem('upibill_hotel_draft_v1', JSON.stringify(draft));

        if (draft.hotelPhone || draft.hotelUpi || (draft.hotelName && draft.hotelName !== 'The Grand Heritage Resort & Spa')) {
          let biz = {};
          try { biz = JSON.parse(localStorage.getItem('upibill_business_v3')) || {}; } catch(e){}
          if (draft.hotelName && draft.hotelName !== 'The Grand Heritage Resort & Spa') biz.name = draft.hotelName;
          if (draft.hotelPhone && !draft.hotelPhone.includes('*****')) biz.phone = draft.hotelPhone;
          if (draft.hotelUpi && !draft.hotelUpi.includes('demobank')) biz.upi = draft.hotelUpi;
          if (draft.hotelAddress && !draft.hotelAddress.includes('Mall Road')) biz.address = draft.hotelAddress;
          if (draft.hotelGstin && !draft.hotelGstin.includes('*****')) biz.gstin = draft.hotelGstin;
          localStorage.setItem('upibill_business_v3', JSON.stringify(biz));
        }
      } catch(e) {}
    }

    let hotelSaveTimer;
    function debounceSaveHotelDraft() {
      clearTimeout(hotelSaveTimer);
      hotelSaveTimer = setTimeout(saveHotelDraft, 400);
    }

    function loadHotelDraft() {
      try {
        const raw = localStorage.getItem('upibill_hotel_draft_v1');
        if (raw) {
          const d = JSON.parse(raw);
          if (d && (d.hotelName || d.items?.length || d.guestName)) {
            if (d.hotelName) document.getElementById('hotel-name').value = d.hotelName;
            if (d.hotelPhone) document.getElementById('hotel-phone').value = d.hotelPhone;
            if (d.hotelGstin) document.getElementById('hotel-gstin').value = d.hotelGstin;
            if (d.hotelAddress) document.getElementById('hotel-address').value = d.hotelAddress;
            if (d.hotelUpi) document.getElementById('hotel-upi').value = d.hotelUpi;
            if (d.bankName && document.getElementById('hotel-bank-name')) document.getElementById('hotel-bank-name').value = d.bankName;
            if (d.bankAcc && document.getElementById('hotel-bank-acc')) document.getElementById('hotel-bank-acc').value = d.bankAcc;
            if (d.bankIfsc && document.getElementById('hotel-bank-ifsc')) document.getElementById('hotel-bank-ifsc').value = d.bankIfsc;
            if (d.guestName) document.getElementById('guest-name').value = d.guestName;
            if (d.guestPhone) document.getElementById('guest-phone').value = d.guestPhone;
            if (d.guestAadhaar && document.getElementById('guest-aadhaar')) document.getElementById('guest-aadhaar').value = d.guestAadhaar;
            if (d.roomNo) document.getElementById('room-no').value = d.roomNo;
            if (d.guestId) document.getElementById('guest-id').value = d.guestId;
            if (d.checkin) document.getElementById('checkin-date').value = d.checkin;
            if (d.checkout) document.getElementById('checkout-date').value = d.checkout;
            if (d.discount) document.getElementById('hotel-discount').value = d.discount;
            if (d.taxRate) document.getElementById('hotel-gst-rate').value = d.taxRate;

            if (d.items && d.items.length > 0) {
              const c = document.getElementById('hotel-items-box');
              c.innerHTML = '';
              d.items.forEach(it => {
                const row = document.createElement('div');
                row.className = 'h-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center';
                row.innerHTML = `
                  <div class="sm:col-span-7 flex items-center gap-1.5">
                    <div class="flex-1 min-w-0">
                      <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Service / Room</label>
                      <input type="text" class="h-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-indigo-500" value="${it.desc || ''}" placeholder="Service / Room">
                    </div>
                    <button type="button" class="sm:hidden btn-del-hotel text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
                  </div>
                  <div class="grid grid-cols-2 gap-2 sm:contents">
                    <div class="sm:col-span-2 min-w-0">
                      <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nights/Qty</label>
                      <input type="number" class="h-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" value="${it.qty || 1}">
                    </div>
                    <div class="sm:col-span-2 min-w-0">
                      <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Rate (₹)</label>
                      <input type="number" step="0.5" class="h-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" value="${it.price || 0}">
                    </div>
                  </div>
                  <div class="hidden sm:block sm:col-span-1 text-center">
                    <button type="button" class="btn-del-hotel text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
                  </div>
                `;
                c.appendChild(row);
                attachHotelEvents(row);
              });
            }
            updateHotelBill();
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
          if (biz.name && document.getElementById('hotel-name')) { document.getElementById('hotel-name').value = biz.name; loadedAny = true; }
          if (biz.phone && document.getElementById('hotel-phone')) { document.getElementById('hotel-phone').value = biz.phone; loadedAny = true; }
          if (biz.upi && document.getElementById('hotel-upi')) { document.getElementById('hotel-upi').value = biz.upi; loadedAny = true; }
          if (biz.address && document.getElementById('hotel-address')) { document.getElementById('hotel-address').value = biz.address; loadedAny = true; }
          if (biz.gstin && document.getElementById('hotel-gstin')) { document.getElementById('hotel-gstin').value = biz.gstin; loadedAny = true; }
          if (loadedAny) {
            updateHotelBill();
            return true;
          }
        }
      } catch(e) {}
      return false;
    }

    // Helper to generate combined filename: Shopkeeper_Customer_InvNo_UPIBillMaker
    function getHotelCombinedFilename(ext = 'pdf') {
      const cleanPart = (str, fallback = '') => {
        if (!str) return fallback;
        const cleaned = str.trim()
          .replace(/[^\w\d\s-]/gi, '')
          .replace(/[\s-]+/g, '_')
          .replace(/^_+|_+$/g, '');
        return cleaned || fallback;
      };

      const shop = cleanPart(document.getElementById('hotel-name')?.value || document.getElementById('prev-hotel-name')?.innerText, 'Hotel');
      const customer = cleanPart(document.getElementById('guest-name')?.value || document.getElementById('prev-guest-name')?.innerText, 'Guest');
      const invNo = cleanPart(document.getElementById('folio-no')?.value || document.getElementById('prev-folio-no')?.innerText, 'Folio');

      const base = `${shop}_${customer}_${invNo}_UPIBillMaker`;
      return ext ? `${base}.${ext.replace(/^\./, '')}` : base;
    }

    async function renderHotelCanvas() {
      const card = document.getElementById('hotel-bill-preview');
      if (!card) throw new Error('Hotel preview container not found');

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
            const clonedCard = clonedDoc.getElementById('hotel-bill-preview');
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
            const origQr = document.getElementById('hotel-qr');
            const cloneQr = clonedDoc.getElementById('hotel-qr');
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

    async function getHotelPNGBlob() {
      const canvas = await renderHotelCanvas();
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

    async function getHotelPDFBlob() {
      const canvas = await renderHotelCanvas();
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
        const blob = await getHotelPDFBlob();
        const filename = getHotelCombinedFilename('pdf');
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

        showDownloadToast('Hotel Folio PDF downloaded successfully!');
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
        const blob = await getHotelPNGBlob();
        const filename = getHotelCombinedFilename('png');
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

        showDownloadToast('Hotel Receipt PNG downloaded successfully!');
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

    function openHotelShareModal() {
      const shop = document.getElementById('hotel-name')?.value || document.getElementById('prev-hotel-name')?.innerText || 'Hotel / Resort';
      const guest = document.getElementById('guest-name')?.value || document.getElementById('prev-guest-name')?.innerText || 'Guest';
      const phone = document.getElementById('guest-phone')?.value || '';
      const room = document.getElementById('room-no')?.value || document.getElementById('prev-room-no')?.innerText || '';
      const folio = document.getElementById('folio-no')?.value || document.getElementById('prev-h-folio')?.innerText || 'Folio';
      const total = document.getElementById('prev-h-total')?.innerText || '₹0.00';
      const upi = document.getElementById('hotel-upi')?.value || document.getElementById('prev-hotel-upi')?.innerText || '';
      const gstin = document.getElementById('hotel-gstin')?.value || '';
      const status = document.getElementById('hotel-status')?.value || 'pending';

      let message = `*HOTEL & LODGING FOLIO / RECEIPT*\n` +
        `*Property:* ${shop}\n` +
        (gstin ? `*GSTIN:* ${gstin}\n` : '') +
        `*Guest:* ${guest}\n` +
        (room ? `*Room/Suite:* ${room}\n` : '') +
        `*Folio No:* ${folio}\n` +
        `*Total Amount:* ${total}\n` +
        `*Status:* ${status === 'paid' ? 'PAID / SETTLED' : 'PAYMENT PENDING'}\n\n`;

      if (status !== 'paid' && upi) {
        const amtClean = total.replace(/[^0-9.]/g, '');
        const upiLink = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(shop)}&am=${encodeURIComponent(amtClean)}&cu=INR&tn=${encodeURIComponent('Folio ' + folio)}`;
        message += `*Pay Online via UPI (Pre-filled):*\n` +
          `${upiLink}\n\n` +
          `Or scan the QR code on your folio receipt. Payee UPI ID: *${upi}*\n`;
      } else if (status === 'paid') {
        message += `Thank you for staying with us! We hope to welcome you again.\n`;
      } else {
        message += `Thank you for choosing our hospitality. Have a pleasant stay!\n`;
      }

      message += `_Generated via upibillmaker.com_`;

      if (window.openBillShareModal) {
        window.openBillShareModal({
          title: `Hotel Folio (${folio})`,
          filename: getHotelCombinedFilename('pdf').replace(/\.pdf$/i, ''),
          customerPhone: phone,
          text: message,
          onGetPNGBlob: getHotelPNGBlob,
          onGetPDFBlob: getHotelPDFBlob,
          onDownloadPNG: downloadAsPNG,
          onDownloadPDF: downloadAsPDF,
          onPrint: printHotelReceipt
        });
      }
    }
    window.openHotelShareModal = openHotelShareModal;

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

    // Responsive Mobile Fit to Screen for Hotel Bill Preview
    let isHotelFitToScreen = true;

    let isHotelPrintingActive = false;

    // Clean Reset Preview Scale Before Printing
    function resetHotelPreviewScaleForPrint() {
      const container = document.getElementById('hotel-bill-preview');
      const viewport = document.getElementById('hotel-preview-viewport');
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

    function restoreHotelScaleAfterPrint() {
      isHotelPrintingActive = false;
      const container = document.getElementById('hotel-bill-preview');
      if (container) {
        container.style.removeProperty('transition');
        container.style.removeProperty('-webkit-transition');
      }
      fitHotelPreviewToScreen();
    }

    window.addEventListener('beforeprint', () => {
      isHotelPrintingActive = true;
      resetHotelPreviewScaleForPrint();
    });
    window.addEventListener('afterprint', () => {
      setTimeout(() => {
        restoreHotelScaleAfterPrint();
      }, 300);
    });

    // High Reliability Hotel Bill Print Invocation
    function printHotelReceipt() {
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      const colPreview = document.getElementById('col-preview');
      if (colPreview) colPreview.classList.remove('hidden');

      isHotelPrintingActive = true;
      window.scrollTo(0, 0);
      resetHotelPreviewScaleForPrint();

      // Set document.title to combined filename so browser "Save as PDF" defaults to it
      const originalTitle = document.title;
      document.title = getHotelCombinedFilename('');

      const restoreHandler = () => {
        window.removeEventListener('focus', restoreHandler);
        window.removeEventListener('touchstart', restoreHandler);
        window.removeEventListener('pointerdown', restoreHandler);
        document.title = originalTitle;
        setTimeout(() => {
          restoreHotelScaleAfterPrint();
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

    function fitHotelPreviewToScreen() {
      if (isHotelPrintingActive || (window.matchMedia && window.matchMedia('print').matches)) {
        return;
      }
      const container = document.getElementById('hotel-bill-preview');
      const viewport = document.getElementById('hotel-preview-viewport');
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

      if (availableWidth < baseWidth && isHotelFitToScreen) {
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
    function updateHotelFloatingBtnState() {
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

    window.addEventListener('resize', fitHotelPreviewToScreen);
    window.addEventListener('scroll', updateHotelFloatingBtnState, { passive: true });

    function escapeHTML(str) {
      return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]);
    }

    // 1-Click Quick Add Hotel Item & Custom Manager
    const defaultQuickHotelItems = [
      { name: 'Deluxe Room (1 Night)', qty: 1, price: 3500 },
      { name: 'Executive Suite (1 Night)', qty: 1, price: 6500 },
      { name: 'Buffet Breakfast (2 Pax)', qty: 2, price: 450 },
      { name: 'Extra Rollaway Bed', qty: 1, price: 800 },
      { name: 'Express Laundry Service', qty: 1, price: 350 },
      { name: 'Airport Pickup & Drop Cab', qty: 1, price: 1200 }
    ];

    function getActiveQuickHotelItems() {
      try {
        const saved = localStorage.getItem('upibill_custom_quick_hotel_items');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch(e) {}
      return defaultQuickHotelItems;
    }

    function renderQuickHotelChips() {
      const container = document.getElementById('quick-hotel-chips-container');
      if (!container) return;
      const items = getActiveQuickHotelItems();
      container.innerHTML = '';
      items.forEach(it => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-[11px] bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-1 rounded-full font-medium transition cursor-pointer shadow-sm hover:scale-[1.02] flex items-center gap-1 active:scale-95';
        const label = it.name.length > 25 ? it.name.substring(0, 23) + '..' : it.name;
        btn.innerHTML = `<span class="text-amber-700 font-bold">+</span> <span>${escapeHTML(label)}</span> <span class="font-mono text-emerald-700 font-bold ml-0.5">₹${it.price}</span>`;
        btn.onclick = () => quickAddHotelItem(it.name, it.qty || 1, it.price);
        container.appendChild(btn);
      });

      // Edit / Customize Action Button
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'text-[10px] font-bold text-amber-800 hover:text-amber-950 bg-amber-100 hover:bg-amber-200 border border-dashed border-amber-400 px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer';
      editBtn.innerHTML = `<i data-lucide="edit-3" class="w-3 h-3 text-amber-700"></i> <span>Edit / Add Custom ⚙️</span>`;
      editBtn.onclick = () => openQuickHotelModal();
      container.appendChild(editBtn);

      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function quickAddHotelItem(name, qty, price) {
      const c = document.getElementById('hotel-items-box');
      if (!c) return;

      // If only 1 row exists and it's empty, replace it
      const rows = c.querySelectorAll('.h-row');
      if (rows.length === 1) {
        const firstDesc = rows[0].querySelector('.h-desc');
        const firstPrice = rows[0].querySelector('.h-price');
        if (firstDesc && !firstDesc.value.trim() && (!firstPrice || parseFloat(firstPrice.value) === 0 || !firstPrice.value)) {
          firstDesc.value = name;
          rows[0].querySelector('.h-qty').value = qty;
          rows[0].querySelector('.h-price').value = price;
          updateHotelBill();
          showDownloadToast(`Added "${name}"`);
          return;
        }
      }

      const div = document.createElement('div');
      div.className = 'h-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center';
      div.innerHTML = `
        <div class="sm:col-span-7 flex items-center gap-1.5">
          <div class="flex-1 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Service / Room</label>
            <input type="text" class="h-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-indigo-500" value="${escapeHTML(name)}">
          </div>
          <button type="button" class="sm:hidden btn-del-hotel text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
        </div>
        <div class="grid grid-cols-2 gap-2 sm:contents">
          <div class="sm:col-span-2 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nights/Qty</label>
            <input type="number" class="h-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" placeholder="Qty" value="${qty}">
          </div>
          <div class="sm:col-span-2 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Rate (₹)</label>
            <input type="number" step="0.5" class="h-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" placeholder="Rate ₹" value="${price}">
          </div>
        </div>
        <div class="hidden sm:block sm:col-span-1 text-center">
          <button type="button" class="btn-del-hotel text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
        </div>
      `;
      c.appendChild(div);
      attachHotelEvents(div);
      updateHotelBill();
      showDownloadToast(`Added "${name}"`);
    }

    // Modal Operations for Custom Quick Hotel Services
    function openQuickHotelModal() {
      const modal = document.getElementById('quick-hotel-modal');
      const list = document.getElementById('quick-hotel-editor-list');
      if (!modal || !list) return;

      const items = getActiveQuickHotelItems();
      list.innerHTML = '';
      items.forEach(it => {
        renderQuickHotelEditorRow(it.name, it.qty, it.price);
      });
      if (items.length === 0) {
        addEmptyQuickHotelRow();
      }
      modal.classList.remove('hidden');
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function closeQuickHotelModal() {
      const modal = document.getElementById('quick-hotel-modal');
      if (modal) modal.classList.add('hidden');
    }

    function renderQuickHotelEditorRow(name = '', qty = 1, price = '') {
      const list = document.getElementById('quick-hotel-editor-list');
      if (!list) return;
      const div = document.createElement('div');
      div.className = 'quick-hotel-row flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200';
      div.innerHTML = `
        <div class="flex-1 min-w-0">
          <input type="text" class="qh-name w-full text-xs px-2.5 py-1.5 bg-white rounded border border-slate-300 focus:ring-2 focus:ring-indigo-500 font-medium" placeholder="Service / Room Name" value="${escapeHTML(name)}">
        </div>
        <div class="w-16 shrink-0">
          <input type="number" min="1" class="qh-qty w-full text-xs px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-center text-slate-800 focus:ring-2 focus:ring-indigo-500" placeholder="Qty" value="${qty || 1}">
        </div>
        <div class="w-24 shrink-0">
          <div class="relative">
            <span class="absolute left-2 top-1.5 text-xs text-slate-400 font-bold">₹</span>
            <input type="number" step="any" min="0" class="qh-price w-full text-xs pl-5 pr-2 py-1.5 bg-white rounded border border-slate-300 font-mono font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500" placeholder="0" value="${price !== '' ? price : ''}">
          </div>
        </div>
        <button type="button" onclick="this.closest('.quick-hotel-row').remove()" class="text-slate-400 hover:text-rose-600 p-1.5 rounded hover:bg-rose-50 transition-colors cursor-pointer shrink-0" title="Delete">
          <i data-lucide="trash-2" class="w-4 h-4 text-rose-500"></i>
        </button>
      `;
      list.appendChild(div);
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function addEmptyQuickHotelRow() {
      renderQuickHotelEditorRow('', 1, '');
      const list = document.getElementById('quick-hotel-editor-list');
      if (list && list.lastElementChild) {
        const inp = list.lastElementChild.querySelector('.qh-name');
        if (inp) inp.focus();
      }
    }

    function saveCustomQuickHotelItems() {
      const rows = document.querySelectorAll('.quick-hotel-row');
      const items = [];
      rows.forEach(r => {
        const name = r.querySelector('.qh-name')?.value.trim();
        const qty = parseInt(r.querySelector('.qh-qty')?.value) || 1;
        const price = parseFloat(r.querySelector('.qh-price')?.value) || 0;
        if (name) {
          items.push({ name, qty, price });
        }
      });

      if (items.length === 0) {
        alert('Please add at least 1 service/room name, or click Reset Defaults.');
        return;
      }

      try {
        localStorage.setItem('upibill_custom_quick_hotel_items', JSON.stringify(items));
      } catch(e) {}

      renderQuickHotelChips();
      closeQuickHotelModal();
      showDownloadToast('Quick hotel services saved! 1-Tap buttons updated.');
    }

    function resetQuickHotelToDefault() {
      if (confirm('Reset quick hotel services to standard defaults?')) {
        try {
          localStorage.removeItem('upibill_custom_quick_hotel_items');
        } catch(e) {}
        renderQuickHotelChips();
        openQuickHotelModal();
        showDownloadToast('Reset to standard hotel services.');
      }
    }

    function importHotelFromCurrentBill() {
      const rows = document.querySelectorAll('#hotel-items-box .h-row');
      let count = 0;
      rows.forEach(r => {
        const name = r.querySelector('.h-desc')?.value.trim();
        const qty = parseInt(r.querySelector('.h-qty')?.value) || 1;
        const price = parseFloat(r.querySelector('.h-price')?.value) || 0;
        if (name) {
          renderQuickHotelEditorRow(name, qty, price);
          count++;
        }
      });

      if (count === 0) {
        showDownloadToast('No hotel items currently in your bill to import.');
      } else {
        showDownloadToast(`Imported ${count} item(s) from current bill! Click "Save My Services".`);
      }
    }

    // Section & Column Customization State
    const hotelSectionVisibility = {
      'col-sno': true,
      'col-sac': true,
      'col-qty': true,
      'col-rate': true,
      'guest-info': true,
      'stay-info': true,
      'amount-in-words': true,
      'upi-qr': true,
      'signatures': true,
      'status-badge': true
    };

    function toggleSectionCustomizer() {
      const drawer = document.getElementById('section-customizer-drawer');
      if (drawer) {
        drawer.classList.toggle('hidden');
      }
    }

    function toggleBillSection(sectionKey, isVisible) {
      hotelSectionVisibility[sectionKey] = isVisible;
      const chk = document.getElementById(`chk-${sectionKey}`) || document.getElementById(`chk-sec-${sectionKey}`);
      if (chk) chk.checked = isVisible;
      applyHotelSectionVisibility();
    }

    function hideBillSection(sectionKey) {
      toggleBillSection(sectionKey, false);
      const label = sectionKey.replace('col-', '').replace('sec-', '').replace('-', ' ');
      showDownloadToast(`Hidden "${label}" - Use 'Customize Bill' to restore`);
    }

    function applyHotelSectionVisibility() {
      const preview = document.getElementById('hotel-bill-preview');
      if (!preview) return;

      // Table columns
      preview.classList.toggle('hide-col-sno', !hotelSectionVisibility['col-sno']);
      preview.classList.toggle('hide-col-sac', !hotelSectionVisibility['col-sac']);
      preview.classList.toggle('hide-col-qty', !hotelSectionVisibility['col-qty']);
      preview.classList.toggle('hide-col-rate', !hotelSectionVisibility['col-rate']);

      // Sections
      const guestInfo = document.getElementById('sec-guest-info');
      if (guestInfo) guestInfo.style.display = hotelSectionVisibility['guest-info'] ? '' : 'none';

      const stayInfo = document.getElementById('sec-stay-info');
      if (stayInfo) stayInfo.style.display = hotelSectionVisibility['stay-info'] ? '' : 'none';

      const words = document.getElementById('sec-amount-in-words');
      if (words) words.style.display = hotelSectionVisibility['amount-in-words'] ? '' : 'none';

      const qr = document.getElementById('prev-hotel-qr-block');
      if (qr) qr.style.display = hotelSectionVisibility['upi-qr'] ? '' : 'none';

      const sig = document.getElementById('sec-hotel-signatures');
      if (sig) sig.style.display = hotelSectionVisibility['signatures'] ? '' : 'none';

      const badge = document.getElementById('prev-hotel-status-badge');
      if (badge) badge.style.display = hotelSectionVisibility['status-badge'] ? '' : 'none';
    }

    function resetSectionVisibility() {
      Object.keys(hotelSectionVisibility).forEach(k => {
        hotelSectionVisibility[k] = true;
        const chk = document.getElementById(`chk-${k}`) || document.getElementById(`chk-sec-${k}`);
        if (chk) chk.checked = true;
      });
      applyHotelSectionVisibility();
      showDownloadToast('All bill sections restored');
    }

    function initSectionVisibility() {
      applyHotelSectionVisibility();
    }

    function initHotelApp() {
      try {
        if (window.lucide && typeof lucide.createIcons === 'function') {
          lucide.createIcons();
        }
      } catch(e) {}
      try {
        const savedFmt = localStorage.getItem('upibill_hotel_format') || 'resort';
        setHotelFormat(savedFmt);
        const savedThm = localStorage.getItem('upibill_hotel_theme') || 'heritage';
        setHotelTheme(savedThm);
      } catch(e) {}
      try {
        const hasDraft = loadHotelDraft();
        if (!hasDraft) {
          loadHotelSampleData();
        }
      } catch(e) {
        try { loadHotelSampleData(); } catch(err) {}
      }
      try { renderQuickHotelChips(); } catch(e) {}
      try { initSectionVisibility(); } catch(e) {}
      try { fitHotelPreviewToScreen(); } catch(e) {}
      try { updateHotelFloatingBtnState(); } catch(e) {}

      window.addEventListener('beforeunload', () => {
        try { saveHotelDraft(); } catch(e) {}
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initHotelApp);
    } else {
      initHotelApp();
    }
